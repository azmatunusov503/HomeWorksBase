/* <- === === === === === === === === === === === === === === === === === === === ===  Maps Set.15.14  === === === === === === === === === === === === === === === === === === === === -> */
/* === Task
	Todo list
 
=== */

const arr = [
	{ id: 1, name: 'Вася' },
	{ id: 2, name: 'Петя' },
	{ id: 1, name: 'Jon' },
	{ id: 3, name: 'Alex' },
	{ id: 1, name: 'Vlad' },
	{ id: 3, name: 'Ilya' },
	{ id: 4, name: 'Вася' },
];

function uniqueization(arr) {
	const ids = new Set(arr.map(({ id }) => id));
	const result = [];
	ids.forEach(id => {
		result.push(arr.find(user => user.id === id));
	});
	return result;
}
console.log(uniqueization(arr));
