const USER_ID = "c5902e9b-da9f-457e-a4fe-df7819153f13";
const SHOW_ID = "c6b583a8-2739-4bf6-b941-a11161dabbbd";

const attempt = () =>
    fetch("http://localhost:8000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            userId: USER_ID,
            showId: SHOW_ID,
            seatLabels: ["B3"],
        }),
    }).then((r) => r.status);

const statuses = await Promise.all(Array.from({ length: 10 }, attempt));
console.log(statuses);