const locations = [
	{ id: 'gtc', name: 'Ciudad de Guatemala', lat: 14.6343, lng: -90.5069 },
	{ id: 'ant', name: 'Antigua', lat: 14.5553, lng: -90.7314 },
	{ id: 'quet', name: 'Quetzaltenango', lat: 14.8406, lng: -91.5188 },
	{ id: 'coban', name: 'Cobán', lat: 15.4735, lng: -90.3796 },
	{ id: 'esc', name: 'Escuintla', lat: 14.3062, lng: -90.7869 },
	{ id: 'pba', name: 'Puerto Barrios', lat: 15.7361, lng: -88.6233 },
	{ id: 'hueh', name: 'Huehuetenango', lat: 15.3167, lng: -91.4828 },
	{ id: 'izab', name: 'Izabal', lat: 15.8336, lng: -88.8181 },
	{ id: 'sac', name: 'Sacatepéquez', lat: 14.6443, lng: -90.6928 },
	{ id: 'sol', name: 'Sololá', lat: 14.7656, lng: -91.1953 },
	{ id: 'tot', name: 'Totonicapán', lat: 14.9153, lng: -91.3658 },
	{ id: 'chimal', name: 'Chimaltenango', lat: 14.6647, lng: -90.9831 },
	{ id: 'jal', name: 'Jalapa', lat: 14.6322, lng: -89.7931 },
	{ id: 'juti', name: 'Jutiapa', lat: 14.3581, lng: -89.8764 },
	{ id: 'zac', name: 'Zacapa', lat: 14.9856, lng: -89.5328 },
	{ id: 'chiqu', name: 'Chiquimula', lat: 14.8022, lng: -89.5456 },
	{ id: 'pet', name: 'Petén', lat: 16.9667, lng: -89.9167 },
	{ id: 'retal', name: 'Retalhuleu', lat: 14.5731, lng: -91.6856 },
	{ id: 'guast', name: 'Guastatoya', lat: 14.9000, lng: -90.0000 },
	{ id: 'san marcos', name: 'San Marcos', lat: 14.9453, lng: -91.7982 },
	{ id: 'alta verapaz', name: 'Alta Verapaz', lat: 15.5000, lng: -90.4167 },
	{ id: 'baja verapaz', name: 'Baja Verapaz', lat: 15.1167, lng: -90.2500 },
	{ id: 'santa rosa', name: 'Santa Rosa', lat: 14.4167, lng: -89.6167 },
	{ id: 'quiche', name: 'Quiché', lat: 15.0167, lng: -91.1333 },
	{ id: 'suchitepequez', name: 'Suchitepéquez', lat: 14.4500, lng: -91.5000 },
];

let map = null;
let markers = {};

document.addEventListener('DOMContentLoaded', () => {
	const locationsList = document.getElementById('locationsList');
	const tripForm = document.getElementById('tripForm');

	// Initialize Leaflet Map
	initMap();

	// Render location checkboxes
	locations.forEach(loc => {
		const id = 'loc-' + loc.id;
		const wrap = document.createElement('label');
		const chk = document.createElement('input');
		chk.type = 'checkbox';
		chk.dataset.id = loc.id;
		chk.id = id;
		chk.dataset.destino = loc.name;
		const span = document.createElement('span');
		span.textContent = loc.name;
		wrap.appendChild(chk);
		wrap.appendChild(span);
		locationsList.appendChild(wrap);

		chk.addEventListener('change', (e) => {
			const destinoInput = document.getElementById('destino');
			if (e.target.checked) {
				addMarker(loc);
				destinoInput.value = loc.name;
			} else {
				removeMarker(loc.id);
				destinoInput.value = '';
			}
		});
	});

	// Handle Trip Form Submission
	tripForm.addEventListener('submit', (e) => {
		e.preventDefault();

		const nombre = document.getElementById('nombre').value;
		const telefono = document.getElementById('telefono').value;
		const correo = document.getElementById('correo').value;
		const destino = document.getElementById('destino').value;

		// Simulate registration (no real data is saved)
		console.log('Registro simulado:', { nombre, telefono, correo, destino });

		// Show success message
		showSuccessMessage(nombre, destino);

		// Reset form
		tripForm.reset();
		
		// Clear selected location
		document.querySelectorAll('.locations-list input[type="checkbox"]').forEach(chk => {
			chk.checked = false;
		});
		document.querySelectorAll('.leaflet-marker-icon').forEach(el => el.remove());
	});
});

function initMap() {
	// Guatemala coordinates: center of the country
	const guatemalaCenter = [14.8, -90.5];

	map = L.map('leafletMap').setView(guatemalaCenter, 7);

	L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
		attribution: '© OpenStreetMap contributors',
		maxZoom: 19,
	}).addTo(map);
}

function addMarker(loc) {
	if (markers[loc.id]) return;

	const marker = L.marker([loc.lat, loc.lng], {
		title: loc.name
	}).bindPopup(`<strong>${loc.name}</strong>`).addTo(map);

	markers[loc.id] = marker;
	map.setView([loc.lat, loc.lng], 9);
}

function removeMarker(id) {
	if (markers[id]) {
		map.removeLayer(markers[id]);
		delete markers[id];
	}
}

function showSuccessMessage(nombre, destino) {
	const successMessage = document.getElementById('successMessage');
	const successDetails = document.getElementById('successDetails');

	successDetails.innerHTML = `
		<strong>${nombre}</strong>, tu viaje a <strong>${destino}</strong> ha sido registrado exitosamente.<br/>
		<br/>
		Pronto recibirás más información en tu correo electrónico.
	`;

	successMessage.style.display = 'flex';
}

function closeSuccessMessage() {
	const successMessage = document.getElementById('successMessage');
	successMessage.style.display = 'none';
}

