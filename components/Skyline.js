function Tower({ x, y, width, height }) {
  const ridge = width * .44;
  const floors = Math.ceil(height / 23);
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <path fill="var(--bg)" d={`M0 56 L${ridge} 0 L${width} 98 V${height} H0Z`} />
      <path fill="currentColor" fillOpacity=".09" d={`M0 56 L${ridge} 0 V${height} H0Z`} />
      {Array.from({ length: floors }, (_, i) => {
        const level = i / floors;
        const top = height * level;
        return <path key={i} d={`M0 ${top+56*(1-level)} L${ridge} ${top} L${width} ${top+98*(1-level)}`} />;
      })}
      {Array.from({ length: 17 }, (_, i) => {
        const t = (i - 8) / 8;
        const left = t < 0;
        const pos = ridge + t * (left ? ridge : width - ridge);
        return <path key={i} strokeWidth={i === 8 ? 3 : 1} d={`M${pos} ${Math.abs(t)*(left?56:98)} V${height}`} />;
      })}
    </g>
  );
}

export default function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
      <Tower x={-92} y={104} width={277} height={610} />
      <Tower x={92} y={364} width={214} height={360} />
      <Tower x={-72} y={474} width={220} height={250} />
      <Tower x={1240} y={192} width={248} height={540} />
      <Tower x={1130} y={428} width={202} height={300} />
      <Tower x={1302} y={312} width={265} height={410} />
    </svg>
  );
}