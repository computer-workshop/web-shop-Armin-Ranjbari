document.addEventListener("DOMContentLoaded", function () {

    const ordersList = document.getElementById("orders-list");
    const ordersTable = document.getElementById("orders-table");
    const ordersEmpty = document.getElementById("orders-empty");

    const orders = getOrders();

    if (orders.length === 0) {
        ordersTable.hidden = true;
        ordersEmpty.hidden = false;
        return;
    }

    ordersTable.hidden = false;
    ordersEmpty.hidden = true;

    const sortedOrders = [...orders].sort((a, b) => {
        return Number(b.id) - Number(a.id);
    });

    sortedOrders.forEach(order => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = order.orderNumber || String(order.id).slice(-6);

       
        const dateCell = document.createElement("td");
        dateCell.textContent = order.date;

        const productsCell = document.createElement("td");

        productsCell.textContent = (order.items || [])
            .map(item => {
                return `${item.name} (تعداد: ${Number(item.qty).toLocaleString("en-US")})`;
            })
            .join("، ");

        const totalCell = document.createElement("td");
        totalCell.textContent =
            `${Number(order.total || 0).toLocaleString("en-US")} تومان`;

        row.appendChild(idCell);
        row.appendChild(dateCell);
        row.appendChild(productsCell);
        row.appendChild(totalCell);

        ordersList.appendChild(row);
    });

});
