/* The icons of the tools in the app, redrawn as flat shapes so they stay sharp at every size. */
const hue = { v: ["#4b2be0", "#cdc3ff"], p: ["#8a4bee", "#dccbff"], b: ["#2f74ee", "#bdd6ff"], g: ["#279a5a", "#b9e9cc"], o: ["#f0861a", "#ffdba8"], r: ["#e8534a", "#ffc8c3"] }
const line = { fill: "none", strokeWidth: 3.4, strokeLinecap: "round", strokeLinejoin: "round" }

/* a sheet with a folded corner, and what is written on it */
const Doc = ({ c, children }) => <><path fill={hue[c][0]} d="M14.5 7H27l12 12v17.5a4.5 4.5 0 0 1-4.5 4.5h-20a4.5 4.5 0 0 1-4.5-4.5v-25A4.5 4.5 0 0 1 14.5 7z" /><path fill={hue[c][1]} d="M27 7v7.5a4.5 4.5 0 0 0 4.5 4.5H39z" /><g stroke="#fff" {...line}>{children}</g></>
/* a picture: hills and a sun */
const Hills = () => <><circle cx="17" cy="17.5" r="3" fill="#fff" /><path fill="#fff" d="M11 35l8.5-11 5.5 6.5 4-4.5 8 9z" /></>
const Pic = ({ c, y = 9 }) => <g transform={`translate(0 ${y - 9})`}><rect x="6" y="9" width="36" height="31" rx="6" fill={hue[c][0]} /><Hills /></g>
const Small = ({ c, x, y, children }) => <g transform={`translate(${x} ${y})`}><rect width="25" height="25" rx="5.5" fill={hue[c][0]} /><g stroke="#fff" {...line} strokeWidth="3">{children}</g></g>
const Two = ({ c, children }) => <><rect x="7" y="6" width="25" height="25" rx="5.5" fill={hue[c][1]} /><Small c={c} x={17} y={17}>{children}</Small></>
const Three = ({ c, children }) => <><rect x="14" y="4" width="26" height="22" rx="5" fill={hue[c][1]} opacity=".55" /><rect x="10" y="9" width="28" height="24" rx="5" fill={hue[c][1]} /><rect x="6" y="15" width="29" height="27" rx="5.5" fill={hue[c][0]} /><g stroke="#fff" {...line} strokeWidth="3">{children}</g></>
const drop = "M24 13.5c4.6 5.4 7 8.8 7 12a7 7 0 0 1-14 0c0-3.2 2.4-6.6 7-12z"

const icons = {
  "Images to PDF": <Doc c="p"><g transform="translate(5.2 6.4) scale(.78)" stroke="none"><Hills /></g></Doc>,
  "Word to PDF": <Doc c="b"><path d="M16 25l3 10 4.5-9 4.5 9 4-10" /></Doc>,
  "Excel to PDF": <Doc c="g"><path d="M19 24l10 12M29 24L19 36" /></Doc>,
  "PowerPoint to PDF": <Doc c="o"><path d="M19 36V24h6.5a4 4 0 0 1 0 8H19" /></Doc>,
  "Compress PDF": <><rect x="5" y="20.5" width="38" height="7" rx="3.5" fill={hue.r[1]} /><path stroke={hue.r[0]} {...line} strokeWidth="4" d="M24 4v10M18.500 9.500L24 15l5.500-5.500M24 44V34M18.500 38.500L24 33l5.500 5.500" /></>,
  "Protect PDF": <><path stroke={hue.v[1]} {...line} strokeWidth="5" d="M14.500 24v-7a9.500 9.500 0 0 1 19 0v7" /><rect x="7" y="21" width="34" height="22" rx="6" fill={hue.v[0]} /><path stroke="#fff" {...line} strokeWidth="4" d="M24 30v4.500" /></>,
  "Unlock PDF": <><path stroke={hue.g[1]} {...line} strokeWidth="5" d="M14.500 24v-8a9.500 9.500 0 0 1 17.500-5" /><rect x="7" y="21" width="34" height="22" rx="6" fill={hue.g[0]} /><path stroke="#fff" {...line} strokeWidth="4" d="M24 30v4.500" /></>,
  "PDF to Images": <><path fill={hue.p[1]} d="M9 5h16l10 10v14H5V9a4 4 0 0 1 4-4z" /><g transform="translate(10.500 9.500) scale(.8)"><Pic c="p" /></g></>,
  "PDF Viewer": <><path fill={hue.v[0]} d="M4 9c7-1.500 13 0 18.500 4v27C17 36.500 11 35.500 4 37z" /><path fill={hue.v[1]} d="M44 9c-7-1.500-13 0-18.500 4v27c5.500-3.500 11.500-4.500 18.500-3z" /><path stroke="#fff" {...line} strokeWidth="3" d="M9.500 18.500c2.500 0 5 .500 7 1.500M9.500 26c2.500 0 5 .500 7 1.500" /></>,
  "PDF Editor": <Doc c="p"><path fill="#fff" stroke="none" d="M17 36l1.500-6.500L28 20.500a2.500 2.500 0 0 1 3.500 0l1.300 1.300a2.500 2.500 0 0 1 0 3.500L23.500 34.500z" /></Doc>,
  "PDF Annotator": <Doc c="o"><path stroke={hue.o[1]} strokeWidth="4.500" d="M17 25h15" /><path strokeWidth="3" d="M17 35c2-4 4-4 5.500 0s3.500 0 5-2 2.500-1 4.500 1" /></Doc>,
  "Sign PDF": <><path fill={hue.b[0]} d="M11 28L29 9.500a4.500 4.500 0 0 1 6.300 0l3.200 3.200a4.500 4.500 0 0 1 0 6.300L20 37z" /><path fill={hue.b[1]} d="M9.500 30l8.500 8.500L6 42z" /><path stroke={hue.b[1]} {...line} strokeWidth="4" d="M28 41h13" /></>,
  "Add Watermark": <Doc c="b"><path fill="#fff" stroke="none" transform="translate(5.400 8.500) scale(.8)" d={drop} /></Doc>,
  "Add Page Numbers": <Doc c="g"><path strokeWidth="3" d="M16.500 26.500l3-2V36M25 27.500c.500-4.500 7-4 6.500 0-.300 2.500-3.500 4.500-6.500 8.500h7" /></Doc>,
  "Merge PDF": <Two c="v"><path d="M12.500 7v11M7 12.500h11" /></Two>,
  "Split PDF": <><path fill={hue.o[0]} d="M9 5h18l9 9v7.500H5V9a4 4 0 0 1 4-4z" /><path stroke="#fff" {...line} d="M11.500 14.500H21" /><path fill={hue.o[1]} d="M12 26.500h31V39a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" /></>,
  "Extract Pages": <Two c="b"><path d="M12.500 18.500V7M7.500 11.500l5-5 5 5" /></Two>,
  "Rotate Pages": <><path stroke={hue.g[1]} {...line} strokeWidth="4.500" d="M6 21C9 10 24 3 37 12.500M39 5v9.500h-9.500" /><rect x="13" y="19" width="22" height="25" rx="5" fill={hue.g[0]} /></>,
  "Crop PDF": <><path fill={hue.p[1]} d="M16 16h17v17H16z" /><path stroke={hue.p[0]} {...line} strokeWidth="4.500" d="M13 4v26a5 5 0 0 0 5 5h26M4 13h26a5 5 0 0 1 5 5v26" /></>,
  "Pages per Sheet": <><rect x="5" y="5" width="38" height="38" rx="8" fill={hue.v[0]} /><g fill="#fff"><rect x="11" y="11" width="11.500" height="11.500" rx="2.500" /><rect x="11" y="25.500" width="11.500" height="11.500" rx="2.500" /><rect x="25.500" y="25.500" width="11.500" height="11.500" rx="2.500" /></g><rect x="25.500" y="11" width="11.500" height="11.500" rx="2.500" fill={hue.v[1]} /></>,
  "Photo Editor": <><path stroke={hue.v[1]} {...line} strokeWidth="5" d="M7 12h34M7 24h34M7 36h34" /><g fill={hue.v[0]}><circle cx="31" cy="12" r="6.500" /><circle cx="16" cy="24" r="6.500" /><circle cx="28" cy="36" r="6.500" /></g></>,
  "Image Cropper": <><g transform="translate(9.500 10) scale(.6)"><Pic c="b" /></g><path stroke={hue.b[1]} {...line} strokeWidth="4.500" d="M5 14V9a4 4 0 0 1 4-4h5M34 5h5a4 4 0 0 1 4 4v5M43 34v5a4 4 0 0 1-4 4h-5M14 43H9a4 4 0 0 1-4-4v-5" /></>,
  "Image Rotator": <><path stroke={hue.g[1]} {...line} strokeWidth="4.500" d="M7 20C10 8 25 3 37 11M39 4v9h-9" /><g transform="translate(6.500 15) scale(.72)"><Pic c="g" /></g></>,
  "Circle Crop": <><rect x="5" y="5" width="38" height="38" rx="8" fill={hue.o[1]} /><circle cx="24" cy="24" r="15.500" fill={hue.o[0]} /><circle cx="24" cy="20" r="5" fill="#fff" /><path fill="#fff" d="M14.500 34c1.500-5.500 5-7.500 9.500-7.500s8 2 9.500 7.500a14 14 0 0 1-19 0z" /></>,
  "Blur & Redact": <><circle cx="24" cy="24" r="19" fill={hue.v[1]} /><path stroke={hue.v[0]} {...line} strokeWidth="3.500" d="M16.500 32.500c4 4 11 4 15 0" /><rect x="3" y="15" width="42" height="11" rx="3.500" fill={hue.v[0]} /><path fill="#fff" d="M12 18h5v5h-5zM21.500 18h5v5h-5zM31 18h5v5h-5z" /></>,
  "Add Text to Image": <><rect x="5" y="7" width="38" height="34" rx="7" fill={hue.b[0]} /><path stroke="#fff" {...line} strokeWidth="4.500" d="M15.500 17h17M24 17v15" /></>,
  "Image Watermark": <><rect x="5" y="7" width="38" height="34" rx="7" fill={hue.p[0]} /><path fill="#fff" d={drop} /></>,
  "Remove Solid Background": <><rect x="5" y="5" width="38" height="38" rx="8" fill="#f1eeff" /><path fill={hue.g[1]} d="M13 5h11v9.500H5V13a8 8 0 0 1 8-8zM24 14.500h19V24H24zM5 24h19v9.500H5zM24 33.500h19V35a8 8 0 0 1-8 8H24z" /><path fill={hue.g[0]} d="M13 35c-2-13 6-21 22-22 1 15-6 24-18 21z" /><path stroke="#fff" {...line} strokeWidth="2.800" d="M15 34c4-6 8-10 13-13" /></>,
  "Image Compressor": <><g transform="translate(7.500 0) scale(.69)"><Pic c="r" y={24} /></g><path stroke={hue.r[1]} {...line} strokeWidth="4.500" d="M24 3v8M18.500 7l5.500 5 5.500-5M11 43h26" /></>,
  "Image Resizer": <><rect x="5" y="5" width="38" height="38" rx="8" fill={hue.b[1]} /><path stroke={hue.b[0]} {...line} strokeWidth="4.500" d="M14 34l20-20M24 13h11v11M24 35H13V24" /></>,
  "Image Converter": <><path stroke={hue.o[0]} {...line} strokeWidth="5" d="M6 17h33M30 7.500l10 9.500" /><path stroke={hue.o[1]} {...line} strokeWidth="5" d="M42 31H9M18 40.500L8 31" /></>,
  "HEIC to JPG": <Two c="p"><path d="M6.500 12.500h11.500M13 7.500l5 5-5 5" /></Two>,
  "Remove Metadata": <><path fill={hue.r[1]} d="M24 4c9 0 15.500 6.300 15.500 14.800C39.500 29 29 38 24 44 19 38 8.500 29 8.500 18.800 8.500 10.300 15 4 24 4z" /><path stroke={hue.r[0]} {...line} strokeWidth="5" d="M17.500 12.500l13 13M30.500 12.500l-13 13" /></>,
  "Stitch Screenshots": <><path fill={hue.g[1]} d="M12 8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v14H12z" /><path fill={hue.g[0]} d="M12 26h24v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" /><path stroke={hue.g[0]} {...line} strokeWidth="3" d="M18 12.500h12" /><path stroke="#fff" {...line} strokeWidth="3" d="M18 35.500h12" /></>,
  "Image Combiner": <><rect x="5" y="5" width="18" height="38" rx="5" fill={hue.v[0]} /><rect x="26" y="5" width="17" height="17.500" rx="5" fill={hue.v[1]} /><rect x="26" y="25.500" width="17" height="17.500" rx="5" fill={hue.v[1]} /><circle cx="14" cy="14" r="3" fill="#fff" /></>,
  "Batch Compressor": <Three c="r"><path d="M20.500 20.500v13M14.500 28l6 6 6-6" /></Three>,
  "Batch Converter": <Three c="o"><path d="M13 25.500h15M24.500 21.500l4 4M28.500 32.500h-15M17 36.500l-4-4" /></Three>,
  "Batch Resize": <Three c="b"><path d="M15 34l11-11M20 22h7v7M21 35h-7v-7" /></Three>,
}

export default function Icon({ name, className }) {
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">{icons[name]}</svg>
}
