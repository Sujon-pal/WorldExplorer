import React, { use } from "react";

const Countries = ({countriesPromise}) => {
  const countries = use(countriesPromise);

  return (
    <div> 

       <h1 className="text-amber-500"> Countries : {countries.length}</h1> 
    </div>

  );
};

export default Countries;
