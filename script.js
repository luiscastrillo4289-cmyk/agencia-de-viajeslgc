document.addEventListener("DOMContentLoaded", () => {

    const carrito_count = document.getElementsByClassName('carrito-count')[0];
    const buttons = document.querySelectorAll('.agregar-carrito');
    const botonCarrito = document.getElementById('boton-carrito');
    const carritoDropdown = document.getElementById('carrito-dropdown');
    const listaCarrito = document.getElementById('lista-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    const carritoVacio = document.getElementById('carrito-vacio');

    let count = 0;
    let Totalcarrito = [];

    botonCarrito.addEventListener('click', (e) => {
        e.stopPropagation();
        carritoDropdown.classList.toggle('activo');
    });

    document.addEventListener('click', (e) => {
        if (!carritoDropdown.contains(e.target) && !botonCarrito.contains(e.target)) {
            carritoDropdown.classList.remove('activo');
        }
    });

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

            count++;
            carrito_count.textContent = count;

            button.textContent = "Producto agregado";
            button.classList.add('btn-success');

            const data = e.target.closest('.Producto');
            leerDatos(data);

            setTimeout(() => {
                button.textContent = "Agregar al carrito";
                button.classList.remove('btn-success');
            }, 1000);
        });
    });

    function leerDatos(producto) {
        const infoProducto = {
            id: producto.querySelector('a').getAttribute('data-id'),
            img: producto.querySelector('img').src,
            titulo: producto.querySelector('h5').textContent,
            precio: parseInt(producto.querySelector('.destino-info p').textContent),
            cantidad: 1
        };

        const existe = Totalcarrito.some(producto => {
            return producto.id === infoProducto.id;
        });

        if (existe) {
            Totalcarrito = Totalcarrito.map(producto => {
                if (producto.id == infoProducto.id) {
                    producto.cantidad++;
                }
                return producto;
            });
        } else {
            Totalcarrito.push(infoProducto);
        }

        MostarCarrito(Totalcarrito);
    }

    function MostarCarrito(Totalcarrito) {
        listaCarrito.innerHTML = "";
        let sumaTotal = 0;

        if (Totalcarrito.length === 0) {
            carritoVacio.style.display = "block";
            totalCarrito.textContent = "Total: $0";
            return;
        } else {
            carritoVacio.style.display = "none";
        }

        Totalcarrito.forEach(producto => {
            const div = document.createElement('div');
            const totalProducto = producto.precio * producto.cantidad;
            sumaTotal += totalProducto;

            div.classList.add('item-carrito');
            div.innerHTML = `
                <img src="${producto.img}" alt="${producto.titulo}">
                <div class="item-carrito-info">
                    <h5>${producto.titulo}</h5>
                    <p>Cantidad: ${producto.cantidad}</p>
                    <p>Precio: $${producto.precio}</p>
                </div>
                <div class="item-carrito-acciones">
                    <span>$${totalProducto}</span>
                    <a href="#" class="eliminar" data-id="${producto.id}">X</a>
                </div>
            `;

            listaCarrito.appendChild(div);
        });

        totalCarrito.textContent = `Total: $${sumaTotal}`;
        eliminarProducto();
    }

    function eliminarProducto() {
        const botonesEliminar = document.querySelectorAll('.eliminar');

        botonesEliminar.forEach(boton => {
            boton.addEventListener('click', (e) => {
                e.preventDefault();

                const id = e.target.getAttribute('data-id');
                const productoEliminar = Totalcarrito.find(producto => producto.id === id);

                if (productoEliminar) {
                    count = count - productoEliminar.cantidad;
                    carrito_count.textContent = count;
                }

                Totalcarrito = Totalcarrito.filter(producto => producto.id !== id);
                MostarCarrito(Totalcarrito);
            });
        });
    }

});