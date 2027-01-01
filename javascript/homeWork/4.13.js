/* === Task
	Сделать функцию для настольных игр. Функция принимает тип
	dice, который надо бросить: d4, d6, d8, d10, d12, d16, d20
	и возвращает случайное целое число на этом интервале с
	включёнными границами:
	— d6 - возможные значения - 1, 2, 3, 4, 5, 6 	
=== */
function dice(value) {
	const params = {
		D4: 4,
		D6: 6,
		D8: 8,
		D10: 10,
		D12: 12,
		D16: 16,
		D20: 20,
	};
	if (!params[value]) {
		return null;
	}
	return Math.floor(1 + Math.random() * params[value]);
}
console.log(dice('D8'));
