/**
 * Simplified labelled diagram of the blood vessels around the pancreas,
 * used in the borderline resectable pancreatic cancer article.
 */
export default function VesselDiagram() {
 return (
  <figure className="mb-8 w-full">
   <div
    className="w-full overflow-hidden"
    style={{
     borderRadius: '16px',
     boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
     backgroundColor: '#ffffff',
    }}
   >
    <svg
     viewBox="0 0 640 440"
     className="w-full h-auto block"
     role="img"
     aria-labelledby="vessel-diagram-title vessel-diagram-desc"
    >
     <title id="vessel-diagram-title">
      Blood vessels around the pancreas
     </title>
     <desc id="vessel-diagram-desc">
      Simplified diagram showing the portal vein, superior mesenteric vein,
      superior mesenteric artery, coeliac axis and common hepatic artery next
      to the pancreas, with a tumour in the head of the pancreas touching the
      vein.
     </desc>
    <defs>
     <marker id="vd-dot" markerWidth="6" markerHeight="6" refX="3" refY="3"><circle cx="3" cy="3" r="2" fill="#5b6b78"/></marker>
    </defs>
    <rect x="0" y="0" width="640" height="440" rx="16" fill="#ffffff"/>
    <path d="M395 40V380" stroke="#e9b7b0" strokeWidth="26" strokeLinecap="round" fill="none"/>
    <path d="M170 270C170 230 230 225 290 240C360 240 430 215 540 195C565 190 575 215 550 232C470 265 400 285 320 290C300 330 220 345 185 320C170 308 168 290 170 270Z" fill="#f1dcc0" stroke="#b58f5f" strokeWidth="2"/>
    <path d="M300 85V365" stroke="#3b73b9" strokeWidth="14" strokeLinecap="round" fill="none"/>
    <path d="M395 110H345M395 165H342V365" stroke="#c0392b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M345 110C320 98 270 96 232 104" stroke="#c0392b" strokeWidth="7" strokeLinecap="round" fill="none"/>
    <circle cx="270" cy="276" r="24" fill="#8a5a8f" fillOpacity="0.35" stroke="#6b3d70" strokeWidth="2.5" strokeDasharray="5 4"/>
    <g fontSize="14" fill="#1f3a4d" fontFamily="inherit">
     <text x="300" y="58" textAnchor="middle" fontWeight="600">Portal vein</text>
     <text x="410" y="48" fontWeight="600">Aorta</text>
     <text x="410" y="96" fontWeight="600">Coeliac axis</text>
     <text x="16" y="86" fontWeight="600">Common hepatic</text>
     <text x="16" y="104" fontWeight="600">artery</text>
     <text x="16" y="236" fontWeight="600">Head of pancreas</text>
     <text x="16" y="336" fontWeight="600">Tumour (example)</text>
     <text x="470" y="262" fontWeight="600">Body and tail</text>
     <text x="470" y="280" fontWeight="600">of pancreas</text>
     <text x="16" y="378" fontWeight="600">Superior mesenteric vein (SMV)</text>
     <text x="360" y="392" fontWeight="600">Superior mesenteric artery (SMA)</text>
    </g>
    <g stroke="#5b6b78" strokeWidth="1.2" fill="none" markerEnd="url(#vd-dot)">
     <path d="M406 92L350 108"/>
     <path d="M64 100L228 104"/>
     <path d="M140 238L190 262"/>
     <path d="M146 330L254 292"/>
     <path d="M468 272L440 258"/>
     <path d="M236 372L296 352"/>
     <path d="M356 386L344 362"/>
    </g>
    <g fontSize="13" fill="#1f3a4d">
     <rect x="16" y="408" width="26" height="8" rx="4" fill="#3b73b9"/><text x="48" y="417">Vein</text>
     <rect x="100" y="408" width="26" height="8" rx="4" fill="#c0392b"/><text x="132" y="417">Artery</text>
     <circle cx="212" cy="412" r="8" fill="#8a5a8f" fillOpacity="0.35" stroke="#6b3d70" strokeWidth="1.5" strokeDasharray="3 2"/><text x="226" y="417">Tumour touching the vein</text>
    </g>
    </svg>
   </div>
   <figcaption
    className="text-sm mt-3"
    style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}
   >
    Simplified diagram, not to scale. The vessels run behind the pancreas. A
    tumour that touches the superior mesenteric vein or portal vein is one
    common reason a cancer is called borderline resectable.
   </figcaption>
  </figure>
 );
}
