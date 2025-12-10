import React, { use } from "react";
import styles from "./boton.module.css";
import { useMemo } from "react";

const boton = ({ title }) => {
  const color = useMemo(() => {
    if (title === "Editar") return "#FFE135";
    if (title === "Crear") return "#90EE90";
    return "#FF7F7F";
  });

  return (
    <button className={styles.btn} style={{ backgroundColor: color }}>
      {title}
    </button>
  );
};

export default boton;
