"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Glyph } from "@/components/pictures";

export function EvidenceForm() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const previewRef = useRef<string | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState<"gallery" | "camera" | null>(null);
  const [live, setLive] = useState(false);
  const [shot, setShot] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!live || !video || !stream) return;
    video.srcObject = stream;
    void video.play().catch(() => setError("The live view could not start."));
  }, [live]);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }

  async function send(source: "gallery" | "camera", file: File) {
    setError("");
    setPending(source);
    const body = new FormData();
    body.set("source", source);
    body.set("image", file);
    const response = await fetch("/api/evidence", { method: "POST", body });
    const payload = (await response.json().catch(() => null)) as { id?: string; error?: string } | null;
    setPending(null);
    if (!response.ok || !payload?.id) {
      setError(payload?.error ?? "The upload did not succeed.");
      return;
    }
    stopCamera();
    router.push(`/app/evidence/${payload.id}`);
    router.refresh();
  }

  async function openCamera() {
    setError("");
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = null;
    setPreview(null);
    setShot(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser cannot open a live camera. Gallery upload still works.");
      return;
    }
    const attempts: MediaStreamConstraints[] = [
      { audio: false, video: { facingMode: { ideal: "environment" } } },
      { audio: false, video: true },
    ];
    for (const constraints of attempts) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        stopCamera();
        streamRef.current = stream;
        setLive(true);
        return;
      } catch {
        // Try the next camera constraint.
      }
    }
    setLive(false);
    setError("The camera could not be opened. You can still choose a picture from the gallery.");
  }

  function takePhoto() {
    const video = videoRef.current;
    if (!video?.videoWidth) {
      setError("The live view is not ready yet.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) {
        setError("The still could not be saved.");
        return;
      }
      const file = new File([blob], "live-capture.jpg", { type: "image/jpeg" });
      const url = URL.createObjectURL(blob);
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
      previewRef.current = url;
      setShot(file);
      setPreview(url);
      stopCamera();
      setLive(false);
    }, "image/jpeg", 0.92);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[1.8rem] border border-line bg-white/85 p-5">
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sage-soft text-forest"><Glyph name="gallery" className="h-8 w-8" /></span>
          <h2 className="mt-4 font-serif text-3xl text-forest-deep">Gallery</h2>
          <p className="mt-1 text-sm text-muted">Choose a picture you already have. It is labelled gallery.</p>
          <label className="mt-5 inline-flex cursor-pointer rounded-full bg-forest px-4 py-2 text-sm text-ivory" htmlFor="gallery-file">
            {pending === "gallery" ? "Storing…" : "Choose a picture"}
            <input id="gallery-file" className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" disabled={pending !== null} onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void send("gallery", file);
            }} />
          </label>
        </section>
        <section className="rounded-[1.8rem] bg-forest p-5 text-ivory">
          <div className="flex items-center gap-3">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-forest-mid"><Glyph name="camera" className="h-8 w-8" /></span>
            <div>
              <h2 className="font-serif text-3xl">Live capture</h2>
              <p className="text-sm text-sage-soft">A still from the camera. Labelled capture, not proof of a scene.</p>
            </div>
          </div>
          <div className="mt-4 overflow-hidden rounded-3xl bg-forest-deep">
            {live ? <video ref={videoRef} className="aspect-[4/3] w-full object-cover" autoPlay muted playsInline aria-label="Live camera" /> : preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Still from the live camera" className="aspect-[4/3] w-full object-cover" />
            ) : <div className="flex aspect-[4/3] items-center justify-center text-sm text-sage-soft">Camera is off</div>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {live ? (
              <>
                <button type="button" onClick={takePhoto} className="rounded-full bg-ivory px-4 py-2 text-sm text-forest-deep">Take photo</button>
                <button type="button" onClick={() => { stopCamera(); setLive(false); }} className="rounded-full border border-sage px-4 py-2 text-sm">Close</button>
              </>
            ) : shot ? (
              <>
                <button type="button" disabled={pending !== null} onClick={() => void send("camera", shot)} className="rounded-full bg-ivory px-4 py-2 text-sm text-forest-deep disabled:opacity-60">{pending === "camera" ? "Storing…" : "Use this photo"}</button>
                <button type="button" onClick={() => void openCamera()} className="rounded-full border border-sage px-4 py-2 text-sm">Retake</button>
              </>
            ) : (
              <button type="button" onClick={() => void openCamera()} className="rounded-full bg-ivory px-4 py-2 text-sm text-forest-deep">Open camera</button>
            )}
          </div>
        </section>
      </div>
      {error ? <p role="alert" className="text-sm text-clay">{error}</p> : null}
    </div>
  );
}
