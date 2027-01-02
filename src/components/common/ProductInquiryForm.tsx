"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { AttachmentConfig, InquiryFormConfig, InquiryField } from "@/types/inquiry";
import styles from "./ProductInquiryForm.module.css";

type FieldMap = Record<string, string>;

function validateField(field: InquiryField, raw: string) {
  const value = raw.trim();
  if (!value) return field.required ? "This field is required." : "";
  if (field.kind === "select" && !field.options.includes(value)) {
    return "Select one of the listed options.";
  }
  if (field.kind === "quantity") {
    const match = value.match(/^((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*([\p{L}][\p{L}\p{M}\s./²³-]*)?$/u);
    const unit = match?.[2]?.toLowerCase();
    if (!match || !/[1-9]/.test(match[1]) || (field.units && !field.units.some(u => u.toLowerCase() === unit))) {
      return field.units
        ? "Enter a positive quantity in " + field.units.join(" or ") + "."
        : "Enter a positive quantity, with or without a unit.";
    }
  }
  return "";
}

function validAttachment(value: unknown): value is AttachmentConfig {
  if (!value || typeof value !== "object") return false;
  const { label, hint, formats } = value as Partial<AttachmentConfig>;
  return typeof label === "string" && label.trim().length > 0 &&
    typeof hint === "string" && !!formats && typeof formats === "object" &&
    Object.keys(formats).length > 0 && Object.entries(formats).every(
      ([extension, mime]) => extension.startsWith(".") && typeof mime === "string" && mime.length > 0
    );
}

function validateFile(file: File | null, attachment: InquiryFormConfig["attachment"]) {
  if (!file || !attachment) return "";
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const mime = attachment.formats[extension];
  return mime && (!file.type || file.type === mime)
    ? ""
    : "Choose a file matching these formats: " + attachment.hint + ".";
}

export default function ProductInquiryForm({ config }: { config: InquiryFormConfig }) {
  const { fields } = config;
  const attachment = validAttachment(config.attachment) ? config.attachment : undefined;
  const prefix = useId();
  const picker = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<FieldMap>({});
  const [errors, setErrors] = useState<FieldMap>({});
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const fileError = validateFile(file, attachment);

  function chooseFile(next: File | null) {
    if (!next && picker.current) picker.current.value = "";
    setFile(next);
    setStatus("");
  }

  function populate(sample: boolean) {
    setValues(sample ? Object.fromEntries(fields.map(f => [f.id, f.sample ?? ""])) : {});
    if (attachment && !sample) chooseFile(null);
    setErrors({});
    setStatus("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: FieldMap = {};
    for (const field of fields) {
      const error = validateField(field, values[field.id] ?? "");
      if (error) next[field.id] = error;
    }
    setErrors(next);
    const first = fields.find(field => next[field.id]);
    if (first || fileError) {
      setStatus("Please correct the highlighted fields. No inquiry was sent.");
      const control = first ? document.getElementById(prefix + first.id) : picker.current;
      control?.focus();
      return;
    }
    setStatus(`${config.category} inquiry validated successfully. No inquiry was sent.`);
  }

  return (
    <form className={styles.panel} aria-labelledby={prefix + "title"}
      noValidate autoComplete="off" onSubmit={submit}>
      <h3 id={prefix + "title"}>{config.title || config.category + " inquiry"}</h3>
      <p className={styles.hint}>Fields marked * are required.</p>
      <fieldset className={styles.requirements}>
        <legend>01 / PRODUCT REQUIREMENTS</legend>
        <div className={styles.fields}>
          {fields.map(field => {
            const id = prefix + field.id;
            const error = errors[field.id];
            const props = {
              id,
              required: field.required,
              value: values[field.id] ?? "",
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? id + "-error" : undefined,
              onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                const value = event.target.value;
                setValues({ ...values, [field.id]: value });
                if (error) setErrors({ ...errors, [field.id]: validateField(field, value) });
                setStatus("");
              },
            };
            return (
              <div key={field.id} className={field.fullWidth ? styles.fullWidth : undefined}>
                <label htmlFor={id}>{field.label}</label>
                {field.kind === "select" ? (
                  <div className={styles.select}>
                    <select {...props}>
                      <option value="">{field.placeholder}</option>
                      {field.options.map(option => <option key={option}>{option}</option>)}
                    </select>
                  </div>
                ) : (
                  <input {...props} type="text" placeholder={field.placeholder} />
                )}
                {error && <p className={styles.error} id={id + "-error"}>{error}</p>}
              </div>
            );
          })}
          {attachment && (
            <AttachmentField attachment={attachment} prefix={prefix} picker={picker}
              file={file} fileError={fileError} chooseFile={chooseFile} />
          )}
        </div>
      </fieldset>
      {(config.showSample || config.showClear) && (
        <div className={styles.actions}>
          {config.showSample && <button type="button" onClick={() => populate(true)}>Fill with sample details</button>}
          {config.showClear && <button type="button" onClick={() => populate(false)}>Clear form</button>}
        </div>
      )}
      <button type="submit" className={styles.submit + " primary-button"}>
        {config.submitLabel}
      </button>
      <p className={styles.note}>Prototype: use sample values to try the inquiry flow. No inquiry is sent.</p>
      <p className={styles.status} role="status">{status}</p>
    </form>
  );
}

function AttachmentField({ attachment, prefix, picker, file, fileError, chooseFile }: {
  attachment: AttachmentConfig;
  prefix: string;
  picker: React.RefObject<HTMLInputElement | null>;
  file: File | null;
  fileError: string;
  chooseFile: (next: File | null) => void;
}) {
  return (
    <div className={styles.attachment}>
      <label htmlFor={prefix + "file"}>{attachment.label}</label>
      <div className={styles.upload}>
        <span aria-hidden="true">↑</span> Choose a file
        <input type="file" ref={picker} id={prefix + "file"}
          accept={Object.keys(attachment.formats).join(",")}
          aria-invalid={Boolean(fileError)} aria-describedby={prefix + "formats"}
          onChange={event => chooseFile(event.target.files?.[0] ?? null)} />
      </div>
      <div id={prefix + "formats"} aria-live="polite">
        <p className={styles.note}>{attachment.hint}</p>
        {fileError && <p className={styles.error}>{fileError}</p>}
      </div>
      {file && (
        <div className={styles.selected}>
          <span>{file.name}</span>
          <button type="button" onClick={() => {
            chooseFile(null);
            picker.current?.focus();
          }}>Remove file</button>
        </div>
      )}
    </div>
  );
}
