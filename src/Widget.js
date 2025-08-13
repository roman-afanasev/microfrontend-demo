import React from "react";
import useClient from "shared-utils/useClient";

function Widget() {
  const client = useClient();
  return (
    <div>
      <h2>Виджет кредитов</h2>
      <p>Клиент в виджете: {client.name}</p>
    </div>
  );
}

export default Widget;
