import { useState } from "react";
import "./Panadura.css";

const Panadura1 = () => {

    const [formData, setFormData] = useState({
      name: "",
      id_num: "",
      phone: "",
      email: "",
      qua_of_seats: ""
    });

    const handleInputChange = (event) => {
      const{name , value} =event.target;
      setFormData({
        ...formData,
        [name]:value
      });
    };

    const handleSubmit = async (e) =>{
      e.preventDefault();
      console.log(formData);

      try{
        const response = await fetch("http://localhost:8080/api/panadura1",{
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(formData)
        });

        const data = await response.json();
        console.log("student created", data);


        setSuccessMessage(`Student "${data.name}" created successfully!`);
        setFormData({name: "", id_num: "", phone: "", email: "", qua_of_seats: "" });

      }
      catch(error){
        console.log("error", error.message);
        setErrorMeaasge(`Student create error`)
      }
    };

   const [successMessage, setSuccessMessage] = useState("");
    const [errorMeassge , setErrorMeaasge] = useState("");

  return (
    <>
     <div class="form1">
     <div><h2>Kandy - Panadura  7.00 - 9.00 AM</h2></div>

     {successMessage && (
                    <div className="alert alert-success" role="alert">
                    {successMessage}
                    </div>
                )}

            {errorMeassge && (
                    <div className="alert alert-danger" role="alert">
                    {errorMeassge}
                    </div>
                )}

     <form  onSubmit={handleSubmit}>
        <div className="mb-3">
         
        <div class="row">
          <div class="col">
          <input
                    type="text"
                    className="form-control"
                    placeholder="Enter name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
              />
          </div>

            <div class="col">
                <input
                    type="number"
                    className="form-control"
                    placeholder="Enter ID number"
                    name="id_num"
                    value={formData.id_num}
                    onChange={handleInputChange}
              />
            </div>
        </div>

           
          <div class="row">
              <div class="col">
              <input
                type="number"
                className="form-control"
                placeholder="Enter phone number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
          />

              </div>
           
           <div class="col">
           <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
          />
           </div>
          </div>

           
            <input
                type="number"
                className="form-control"
                placeholder="Enter quantity of seats"
                id="n"
                name="qua_of_seats"
                value={formData.qua_of_seats}
                onChange={handleInputChange}
          />
        </div>



        <button type="submit" className="btn btn-primary" id="btn">
          Submit
        </button>
      </form>
     </div>
    </>
  );
};

export default Panadura1;
