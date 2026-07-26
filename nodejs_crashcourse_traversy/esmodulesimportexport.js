export const name="Yashmmith";

export const greet=()=>{
    return `Hello ${name}`;
}

//  export default name;
//use this for es modules default exports
//for multiple import put export in front of the object 
//or use export{xyz,abc,123} for multipe functions ;
//we can export the default along with one other multiple function using export default name ; export {name1};
//we can then import it using both the syntax import name,{name1} from './xyz.js'