import Landmark from "../components/Landmark";

export default function LandmarkPage() {
    return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            <Landmark
                name="Найвідоміша пам'ятка"
                description="Однією з найвідоміших пам'яток міста є вулиця Пьотрковська, яка є однією з найдовших торгових вулиць у Європі."
                imageUrl="https://lodz.travel/files/public/_processed_/e/d/csm_Piotrkowska_noca_75a3562ed0.jpg"
            />
        </div>
    );
}

