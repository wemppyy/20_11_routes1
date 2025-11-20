export default function Landmark({
    name,
    description,
    isOnlyImage = false,
    imageUrl,
    width = "50%",
    height = "auto",
}) {
    return (
        <div
            style={{
                width: width,
                padding: "10px",
                boxSizing: "border-box",
            }}
        >
            {!isOnlyImage && (<h1>{name}</h1>)}

            <img
                src={imageUrl}
                alt={name}
                width={"100%"}
                height={height}
                style={{ objectFit: "cover" }}
            />

            {!isOnlyImage && (<p>{description}</p>)}
        </div>
    );
}
