import { useEffect, useState } from "react";

function DogBreedSearch() {

    //estado para guardar las imagenes de perros
    const [dogs, setDogs] = useState([]);

    //estado para saber si esta cargando
    const [loading, setLoading] = useState(true);

    //useEffect se ejecuta automaticamente
    //cuando el componente se crea
    useEffect(() => {

        //Funcion async para obtener perros
        const fetchDogs = async () => {

            try {

                //creamos un arreglo con 10 peticiones
                const dogImages = [];

                //hacemos 10 peticiones
                for (let i = 0; i < 10; i++) {

                    const response = await fetch(
                        "https://dog.ceo/api/breeds/image/random"
                    );

                    const data = await response.json();

                    //guardamos la URL
                    dogImages.push(data.message);
                }

                //guardamos todas las imagenes
                setDogs(dogImages);

                //Termino de cargar
                setLoading(false);

            } catch (error) {

            }
        };

        fetchDogs();
    }, []);

    //loading visual
    if (loading) {
        return (
            <div 
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: "40px",
                }}
            >
                {/* gif de carga */}
                <img
                    src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWxjdmMwcmtsdzlvN3QzeGRod3ZlY2d6MTFjMXA1d3hyZm5mYXc1dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xjulTA8SOaEjjhSA81/giphy.gifhttps://cdnl.iconscout.com/lottie/premium/preview-watermark/pet-bone-loading-animation-gif-download-14810173.mp4https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWxjdmMwcmtsdzlvN3QzeGRod3ZlY2d6MTFjMXA1d3hyZm5mYXc1dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xjulTA8SOaEjjhSA81/giphy.gif"
                    alt= "Cargando..."
                    style={{
                        width: "100px",
                    }}
                />

                {/* texto de carga */}
                <p
                    style={{
                        marginTop: "10px",
                        fontSize: "20PX",
                        fontWeight: "bold",
                    }}
                >
                    Cargando...
                </p>
            </div>
        );
    }

    return (
        <div>
            <h2>Razas de perros aleatorias</h2>

            {/* Cuadricula de imagenes */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                    marginTop: "20px",
                }}
            >

                {/* Recorremos el arreglo dogs */}
                {dogs.map((dog, index) => (

                    <img
                        key={index}
                        src={dog}
                        alt="Perro"
                        style={{
                            width: "250px",
                            height: "250px",
                            objectFit: "cover",
                            borderRadius: "10px",
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export default DogBreedSearch;