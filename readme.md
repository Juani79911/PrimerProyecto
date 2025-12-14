La idea de la pagina web hacer una pagina de tienda de videojuegos al estilo Steam.

Primero hice la estructura basica de un html y empece a trabajar con los navbar,
que hay uno en el header y otro en footer, cada uno con sus funciones.

<!-- Navbar del header -->
Al principio utilice un navbar con un submenu desplegable que se abria al pasar el mouse por encima con un hover(tambien use hover para que cambie de color las opciones del navbar para darle una pequeña animacion y poder identificar que opcion estamos eligiendo), que despues modifique cuando implemente js para en vez de usar un hover usar action para que se abra y cierra al hacer click.

<!-- Login y registro -->
Por un lado cree las paginas de login y registrarse, en los cuales use un formulario basico en el que ingresas los datos, en lo cuales en cada casilla hay un PlaceHolder para identificar que dato ingresar en cada uno y un boton de entrar o registrarse para subir los datos segun en que seccion estamos.
Y posteriormente utilice js para introducir la logica en dichas paginas.

<!-- Logica utlizada para la pagina de registro -->
En el caso del registro mediante js llame a los datos ingresados en cada campo y en el caso de la contraseña y email agregue una validacion en la cual si el dato de contraseña y confirmar contraseña no coinciden retorna un mensaje de que los datos no coinciden en rojo.
Tambien guardo los datos ingresados del usuario con un array en LocalStorage.
Y al darle al boton de registrarse despues de lleanr todos los campos, si todo esta correcto, saldra un mensaje de que estas siendo redirigido al login y te mandara a la pagina de logeo.

<!-- Logica utilizada en el login -->
En la pagina de logeo, tendras que ingresar los datos, los cuales son traidos del LocalStorage, entonces en el caso de que el email y contraseña ingresados coincidan con los datos de un usuario registrado que esta almacenado, es un usario valido y sos redirigido a la pagina principal sino te sale un mensaje en rojo avisando que alguno de los datos son incorrectos.

<!-- Pagina principal Usuario -->
En el navbar tenemos los elementos Inicio, Bibloteca, Usuario, Contacto y acceder(al lado derecho).
A traves de js hacemos que cuando el usuario este logeado se muestren todas las opciones del navbar, en el caso de acceder y usuario se ocultan estas se cambian por el nombre del usuario y en el caso donde estaba acceder, al hacer click se abre un submenu de para poder cerrar sesion el cual dicho submenu es creado cuando el usuario esta logeado.

<!-- Dropdowns -->
En el caso de los dropdowns estableci que si tenemos un dropdown abierto y hacemos click para abrir otro, el dropdown que estaba abierto anteriormente se cierra, dejando un unico dropdown abierto en simultaneo.

<!-- Catalogo de juegos -->
Cree un contenedor en el cual estan las tarjetas de cada juego con su foto y precio respectivo y un boxshadow por estetica y para diferenciar mejor cada tarjeta. Los cuales cada juego tiene sus propios data-atributos con su nombre,precio,categorias y descripcion.

<!-- Modal-Flotante-Juegos -->
Cree un modal flotante meidante js el cual se abre al hacer click en alguna de las tarjetas de los juegos, y usando los data-atributos que tiene cada juego abre un modal para la tarjeta clickeada y muestra los datos de ese juego que toma de los data-atributos para que cada juego muestre sus propios datos.
Y agregue un poton de comprar en el cual compara si el precio del juego es gratis pone Jugar ahora y al hacer click manda un alerta de que el juego fue añadido a la bibloteca y en caso de que el juego no sea gratis te rediriga para comprarlo.
Finalmente agregue para que el modal se muestre con una pequeña animacion tipo netflix para que sea mas dinamico y no se abra o cierre de golpe el modal.

<!-- Navbar Footer -->
Hice un navbar con un diseño como el navbar del header,