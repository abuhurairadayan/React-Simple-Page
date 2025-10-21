import React from "react";
import style from './Cards.module.css';

const Cards = (props) => {
  return (
    <section>
      <div className={style.cardContainer}>
        <img className={style.img} src={props.image} alt="" />
        <h2 className={style.title}>{props.title}</h2>
        <p className={style.description}>{props.desc}</p>
      </div>
    </section>
  );
};

export default Cards;
