const DISHES_API_URL =
    "api.json";

let dishes = [];

async function loadDishes() {
    const response = await fetch(DISHES_API_URL);

    if (!response.ok) {
        throw new Error(
            `Ошибка загрузки блюд: ${response.status}`
        );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error(
            "Некорректный формат данных блюд"
        );
    }

    dishes = data.map((dish, index) => {
        const category =
            dish.category === "main-course"
                ? "main"
                : dish.category;

        const sourceId = Number(dish.id);
        const id = Number.isInteger(sourceId)
            ? sourceId
            : index + 1;

        return {
            ...dish,
            id,
            category,
        };
    });
}
