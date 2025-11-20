import { NavLink } from "react-router-dom";

export default function HomePage() {
        return (
            <div>
                <h1>Welcome to the Home Page</h1>
                <nav>
                    <ul>
                        <li>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/landmark">Найпопулярніша пам'ятка</NavLink>
                        </li>
                        <li>
                            <NavLink to="/more-landmark">Більше пам'яток</NavLink>
                        </li>
                        <li>
                            <NavLink to="/photos">Фотографії</NavLink>
                        </li>
                        <li>
                            <NavLink to="/photos/0">Переглянути першу фотографію</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
        );
}