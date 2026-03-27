import { useState, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp", "application/pdf"];
const ACCEPTED_EXTENSIONS = ".png,.jpg,.jpeg,.gif,.webp,.pdf";
const MAX_MB = 5;

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const getFileIcon = (type) => {
  if (type.startsWith("image/")) return "🖼";
  if (type === "application/pdf") return "📄";
  return "📁";
};

function FilePreview({ file, onRemove }) {
  const [imgSrc, setImgSrc] = useState(null);
  const isImage = file.type.startsWith("image/");

  if (isImage && !imgSrc) {
    const reader = new FileReader();
    reader.onload = (e) => setImgSrc(e.target.result);
    reader.readAsDataURL(file);
  }

  return (
    <div className="group relative flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md">
      {/* Thumbnail or icon */}
      <div className="shrink-0">
        {isImage && imgSrc ? (
          <div className="h-20 w-20 overflow-hidden rounded-xl border border-slate-100">
            <img
              src={imgSrc}
              alt={file.name}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-slate-50 text-4xl border border-slate-100">
            {getFileIcon(file.type)}
          </div>
        )}
      </div>

      {/* File info */}
      <div className="min-w-0 flex-1 pt-1">
        <p className="truncate text-sm font-semibold text-slate-800">{file.name}</p>
        <p className="mt-0.5 text-xs text-slate-400 uppercase tracking-wide">{file.type || "unknown"}</p>
        <p className="mt-2 text-xs text-slate-500">{formatBytes(file.size)}</p>
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          Ready to upload
        </span>
      </div>

      {/* Remove button */}
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400 opacity-0 transition-all duration-150 hover:bg-red-100 hover:text-red-500 group-hover:opacity-100"
        aria-label="Remove file"
      >
        ✕
      </button>
    </div>
  );
}

export default function FileUploadForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm();

  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const inputRef = useRef(null);

  const { ref: registerRef, ...registerRest } = register("files", {
    required: "Please select at least one file",
    validate: {
      maxCount: (fl) => fl.length <= 5 || "Maximum 5 files allowed",
      allAccepted: (fl) => {
        const bad = [...fl].find((f) => !ACCEPTED_TYPES.includes(f.type));
        return !bad || `"${bad.name}" — unsupported type. Use PNG, JPG, GIF, WebP, or PDF`;
      },
      allUnderLimit: (fl) => {
        const over = [...fl].find((f) => f.size > MAX_MB * 1024 * 1024);
        return !over || `"${over.name}" exceeds ${MAX_MB} MB`;
      },
    },
  });

  const mergeRef = (el) => {
    registerRef(el);
    inputRef.current = el;
  };

  const selectedFiles = watch("files");
  const fileList = selectedFiles ? [...selectedFiles] : [];

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const files = e.dataTransfer.files;
      if (files.length) {
        // Sync dropped files into the native input so RHF reads them correctly
        const dt = new DataTransfer();
        [...files].forEach((f) => dt.items.add(f));
        if (inputRef.current) inputRef.current.files = dt.files;
        setValue("files", dt.files, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const removeFile = (indexToRemove) => {
    const dt = new DataTransfer();
    fileList.forEach((f, i) => {
      if (i !== indexToRemove) dt.items.add(f);
    });
    setValue("files", dt.files.length ? dt.files : null, { shouldValidate: true });
    if (!dt.files.length) {
      reset({ files: null });
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onSubmit = async () => {
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 80));
      setUploadProgress(i);
    }
  };

  const handleReset = () => {
    reset({ files: null });
    if (inputRef.current) inputRef.current.value = "";
    setUploadProgress(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Upload files</h1>
          <p className="mt-1.5 text-sm text-slate-500">
            PNG, JPG, GIF, WebP, or PDF · Max {MAX_MB} MB per file · Up to 5 files
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`relative cursor-pointer rounded-2xl border-2 border-dashed px-8 py-12 text-center transition-all duration-200 ${
              isDragging
                ? "border-indigo-400 bg-indigo-50 scale-[1.01]"
                : errors.files
                ? "border-red-300 bg-red-50"
                : "border-slate-300 bg-white hover:border-indigo-300 hover:bg-slate-50"
            }`}
          >
            <input
              type="file"
              multiple
              accept={ACCEPTED_EXTENSIONS}
              ref={mergeRef}
              className="hidden"
              {...registerRest}
            />

            <div className="flex flex-col items-center gap-3 pointer-events-none">
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-colors ${
                isDragging ? "bg-indigo-100" : "bg-slate-100"
              }`}>
                {isDragging ? "⬇" : "☁"}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  {isDragging ? "Drop files here" : "Drag & drop files here"}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  or <span className="text-indigo-600 font-medium">browse to choose</span>
                </p>
              </div>
            </div>
          </div>

          {/* Validation error */}
          {errors.files && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
              <span className="mt-0.5 shrink-0">⚠</span>
              <span>{errors.files.message}</span>
            </div>
          )}

          {/* File previews */}
          {fileList.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {fileList.length} file{fileList.length > 1 ? "s" : ""} selected
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors"
                >
                  Clear all
                </button>
              </div>
              {fileList.map((file, i) => (
                <FilePreview key={`${file.name}-${i}`} file={file} onRemove={() => removeFile(i)} />
              ))}
            </div>
          )}

          {/* Upload progress */}
          {isSubmitting && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Uploading…</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Success state */}
          {isSubmitSuccessful && !isSubmitting && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
              <span>✓</span>
              <span className="font-medium">Upload complete!</span>
              <button
                type="button"
                onClick={handleReset}
                className="ml-auto text-xs underline text-emerald-600 hover:text-emerald-800"
              >
                Upload more
              </button>
            </div>
          )}

          {/* Submit */}
          {!isSubmitSuccessful && (
            <button
              type="submit"
              disabled={isSubmitting || fileList.length === 0}
              className="w-full rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isSubmitting ? "Uploading…" : `Upload ${fileList.length > 0 ? `${fileList.length} file${fileList.length > 1 ? "s" : ""}` : "files"}`}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}