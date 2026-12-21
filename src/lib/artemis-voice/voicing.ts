// ============================================================
// ARTEMIS VOICE — DATOS MUSICALES PARA LOS GRÁFICOS
// ============================================================
// Un pequeño coral a 4 voces (MIDI: soprano, alto, tenor, bajo).
// Lo usan las líneas del hero y el dibujo de respaldo de las capturas,
// para que los gráficos muestren conducción de voces real.

export const VOICE_COLORS = ['#5fd3e6', '#7bd88f', '#f2b25c', '#b48ef7'] as const;

export const VOICE_NAMES = ['Soprano', 'Alto', 'Tenor', 'Bass'] as const;

export const CHORALE: readonly (readonly [number, number, number, number])[] = [
	[76, 67, 60, 48], // I
	[76, 69, 60, 45], // vi
	[77, 69, 62, 50], // ii
	[79, 67, 62, 43], // V
	[79, 67, 64, 48], // I
	[77, 69, 65, 53], // IV
	[76, 67, 64, 55], // I6/4
	[74, 67, 65, 55], // V7
	[72, 64, 60, 48], // I
	[72, 65, 57, 41], // IV
	[74, 65, 59, 43], // V7
	[74, 67, 62, 47], // V6
	[72, 67, 64, 48] // I
];

export type Point = { x: number; y: number };

// Smooth line through the points (Catmull-Rom converted to cubic Bézier)
export function smoothPath(points: Point[], tension = 0.5): string {
	if (points.length === 0) return '';
	let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[i - 1] ?? points[i];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[i + 2] ?? p2;
		const c1x = p1.x + ((p2.x - p0.x) / 6) * tension * 2;
		const c1y = p1.y + ((p2.y - p0.y) / 6) * tension * 2;
		const c2x = p2.x - ((p3.x - p1.x) / 6) * tension * 2;
		const c2y = p2.y - ((p3.y - p1.y) / 6) * tension * 2;
		d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
	}

	return d;
}
