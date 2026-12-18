const socket = io();

const form = document.getElementById('createForm');
const mensaje = document.getElementById('mensaje');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        data.duration = Number(data.duration);
        data.price = Number(data.price);

        try {
            const response = await fetch('/api/services', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const result = await response.json();

            if (response.ok) {
                alert('Servicio creado exitosamente');
                mensaje.innerHTML = `<p style="color: green;">Servicio creado: ${result.payload.name}</p>`;
                form.reset();
            } else if (response.status === 400) {
                alert('Hubo un error al validar los datos');
                mensaje.innerHTML = `<p style="color: red;">${result.message}</p>`;
            }
        } catch (err) {
            mensaje.innerHTML = `<p style="color: red;">Se produjo un error al intentar crear el servicio</p>`;
        }
    });
}

const list = document.getElementById('productList');

if (list) {
    socket.on('servicesUpdated', (service) => {
        if (service.deleted) {
            list.querySelector(`li[data-id="${service._id}"]`)?.remove();
            return;
        }

        const existingLi = list.querySelector(`li[data-id="${service._id}"]`);
        const li = existingLi || document.createElement('li');
        li.setAttribute('data-id', service._id);
        li.innerHTML = `
            <h3 class="card-title">${service.name}</h3>
            <div class="card-details">
                <p class="card-price">$${service.price}</p>
                <span>${service.description}</span>
                <span>Duración: ${service.duration} min</span>
                <span>Categoría: ${service.category}</span>
                <span>Estado: ${service.available ? 'Disponible' : 'No disponible'}</span>
            </div>
            <a href="/views/services/${service._id}">
                <button type="button">Ver Detalle</button>
            </a>
        `;
        if (!existingLi) list.appendChild(li);
    });
}

