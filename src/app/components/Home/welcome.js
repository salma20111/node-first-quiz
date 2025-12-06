 import classes from "./welcome.module.css";
 
 
 const Welcome = () => {

    console.log(classes["welcome"]);
    return(
           <section className={classes["welcome"]}>
             <h1 className={classes["title"]}>MAC blog</h1>
             <p className={classes["info"]}>helllo this blog will let you find every thing related to beaty </p>
           </section>
           );
};

export default Welcome;