/**
 * Logotipo oficial de Ownex (vigente desde el 21/12/2026, doc del proyecto
 * "logo-ownex-c.md"): isotipo con la porcion + "Ownex", SIN punto final.
 * Sustituye al antiguo wordmark de texto "Ownex." en toda la web.
 *
 * - `ink`: color del isotipo y de las letras (#0E0F0C sobre claro, #F4F5F1 sobre oscuro).
 * - `slice`: color de la porcion (#10B981 en la marca madre; azul acero en Institutional).
 * - Proporcion fija 1002 x 179: se dimensiona por la altura.
 */
const WORD = [
  { x: 0, d: "M786 -20Q593 -20 440.5 71.5Q288 163 200.5 334.5Q113 506 113 744Q113 983 200.5 1154.5Q288 1326 440.5 1418.0Q593 1510 786 1510Q979 1510 1130.5 1418.0Q1282 1326 1369.5 1154.5Q1457 983 1457 744Q1457 506 1369.5 334.5Q1282 163 1130.5 71.5Q979 -20 786 -20ZM786 188Q913 188 1013.5 251.5Q1114 315 1172.5 439.5Q1231 564 1231 744Q1231 926 1172.5 1050.5Q1114 1175 1013.5 1238.5Q913 1302 786 1302Q658 1302 557.0 1238.0Q456 1174 397.5 1049.5Q339 925 339 744Q339 564 397.5 440.0Q456 316 557.0 252.0Q658 188 786 188Z" },
  { x: 1529, d: "M393 0 57 1118H289L412 655Q439 551 470 424Q493 330 514 220Q536 326 558 418Q589 546 617 655L740 1118H960L1081 655Q1109 549 1140 421Q1162 328 1183 221Q1204 327 1226 419Q1256 547 1284 655L1407 1118H1641L1304 0H1083L945 481Q924 554 904.0 633.5Q884 713 865 796Q857 831 849 866Q841 831 833 797Q813 713 793.0 632.5Q773 552 752 481L614 0Z" },
  { x: 3186, d: "M368 662V0H148V1118H358L360 904Q406 1009 479 1063Q572 1132 704 1132Q818 1132 903.0 1084.0Q988 1036 1036.0 942.5Q1084 849 1084 710V0H864V683Q864 804 801.0 872.0Q738 940 628 940Q554 940 495.0 907.5Q436 875 402.0 813.0Q368 751 368 662Z" },
  { x: 4377, d: "M630 -23Q465 -23 345.0 48.0Q225 119 160.5 248.0Q96 377 96 551Q96 723 159.5 854.0Q223 985 339.0 1058.5Q455 1132 611 1132Q707 1132 796.0 1100.5Q885 1069 956.0 1002.0Q1027 935 1068.5 828.5Q1110 722 1110 570V492H317Q321 391 357 320Q396 240 467.0 199.5Q538 159 632 159Q694 159 744.0 176.5Q794 194 830.5 229.5Q867 265 886 317L1093 268Q1066 182 1002.5 116.0Q939 50 844.5 13.5Q750 -23 630 -23ZM318 656H892Q885 726 862 784Q830 862 767.5 906.0Q705 950 611 950Q518 950 452.0 905.0Q386 860 352 787Q323 726 318 656Z" },
  { x: 5495, d: "M57 0 439 574 80 1118H328L454 914Q506 830 546 753Q560 724 576 695Q590 724 604 753Q640 830 694 914L823 1118H1067L703 566L1084 0H837L687 238Q635 321 596 396Q582 423 568 449Q555 423 542 396Q506 321 454 238L302 0Z" },
];

export function OwnexLogo({
  height = 22,
  ink = "#0E0F0C",
  slice = "#10B981",
  className,
}: {
  height?: number;
  ink?: string;
  slice?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      height={height}
      width={(height * 1002) / 179}
      viewBox="0 0 1002 179"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="scale(0.112991) translate(-149.4 34.2)">
        <g transform="translate(0.66 -164.34) scale(18.5868) translate(-0.85 0.85)">
          <path fill={ink} d="M89.95,52.00 A40 40 0 1 1 48.00,10.05 L49.00,30.02 A20.00 20.00 0 1 0 69.98,51.00Z" />
          <path
            fill={slice}
            transform="translate(2.83 -2.83)"
            d="M52.00,10.05 A40 40 0 0 1 89.95,48.00 L69.98,49.00 A20.00 20.00 0 0 0 51.00,30.02Z"
          />
        </g>
        <g transform="translate(2420.5 1510) scale(1 -1)">
          {WORD.map((l) => (
            <path key={l.x} transform={`translate(${l.x},0)`} fill={ink} d={l.d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
