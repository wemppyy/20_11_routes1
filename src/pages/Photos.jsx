import { useParams } from "react-router-dom";
import Landmark from "../components/Landmark";

export default function Photos() {
    const imageIdToView = useParams().imageIdToView;

    const landmarks = [
        {
            name: "Вулиця Пьотрковська",
            description: `Це серце міста та одна з найдовших торгових вулиць Європи (близько 4,2 км). Вона відома своєю історичною архітектурою, численними кафе, магазинами, ресторанами, а також "Алеєю зірок" для польських діячів кіно та унікальними пам'ятниками, такими як Лавка Юліана Тувіма та Фортепіано Артура Рубінштейна.`,
            imageUrl:
                "https://lodz.travel/files/public/_processed_/e/d/csm_Piotrkowska_noca_75a3562ed0.jpg",
        },
        {
            name: "Мануфактура",
            description: `Цей великий торговий, культурний та розважальний центр розташований у відреставрованих будівлях колишньої текстильної фабрики Ізраеля Познанського. Це вражаючий приклад ревіталізації промислової спадщини, що включає музеї (наприклад, Музей фабрики), магазини, ресторани та велику площу для відпочинку.`,
            imageUrl:
                "https://lodz.travel/files/public/_processed_/e/e/csm_Manufaktura_Panorama_2__fot_P._Wojtyczka_8450770637.jpg",
        },
        {
            name: "Ксьонжи Млин",
            description: `Історичний район, який є чудовим прикладом колишнього промислового поселення з робітничими будинками, фабричними будівлями та палацом. Це унікальна історична прогулянкова зона, що відображає індустріальну історію міста.`,
            imageUrl:
                "https://lodz.travel/files/public/_processed_/2/f/csm_LSSE_1_634971a816.jpg",
        },
        {
            name: "Палаци Лодзя",
            description: `У місті є кілька величних палаців, які колись належали місцевим промисловцям. Найвідоміші з них - це Палац Ізраеля Познанського (сьогодні Музей міста Лодзь) та Палац Гербста (філія Музею мистецтв). Ці архітектурні шедеври демонструють багатство та різноманітність архітектурних стилів міста. `,
            imageUrl:
                "https://lodz.pl/files/public/_processed_/0/a/csm_muzeum-palac-herbsta-lodz-ksiezy-mlyn_c89fcfeaab.jpg",
        },
    ];

    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
            }}
        >
            {!imageIdToView ? (
                <>
                    {landmarks.map((landmark, index) => (
                        <Landmark
                            key={index}
                            name={landmark.name}
                            description={landmark.description}
                            imageUrl={landmark.imageUrl}
                            width="25%"
                            height="250px"
                            isOnlyImage={true}
                        />
                    ))}
                </>
            ) : (
                <>
                    {landmarks
                        .filter(
                            (landmark, index) =>
                                index.toString() === imageIdToView
                        )
                        .map((landmark, index) => (
                            <Landmark
                                key={index}
                                name={landmark.name}
                                description={landmark.description}
                                imageUrl={landmark.imageUrl}
                                width="25%"
                                height="250px"
                                isOnlyImage={true}
                            />
                        ))}
                </>
            )}
        </div>
    );
}
