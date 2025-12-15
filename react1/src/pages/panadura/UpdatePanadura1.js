import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const UpdatePanadura1 = ()  => {

    const {id} = useParams();
    const navigate = useNavigate();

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

        useEffect(() => {
            const fetchPanadura1 = async () =>{
                try{
                    const response1 = await fetch(`http://localhost:8080/api/panadura1/${id}`);
                    const data = await response1.json();
                    setFormData(data);

                }catch(error){
                    console.log("error",error.message);
                }
            }

            fetchPanadura1();
        }, [id]);


        const handleSubmit = async (e) =>{
            e.preventDefault();
            try{
                const response1 = await fetch(`http://localhost:8080/api/panadura1/${id}`,{
                    method: 'PATCH',
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(formData),
                });

                const data = await response1.json();
                console.log("updated",data);
                navigate(`/main`);
            }catch(error){
                console.log("error",error.message);
            }
        }

    return(
        <>
        <div class="form1">
   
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
    )
}

export default UpdatePanadura1;