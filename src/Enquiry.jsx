import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";

function Enquiry()
{
     const rName = useRef();
     const rPhone = useRef();

     const [name, setName] = useState("");
     const [phone, setPhone] = useState("");
     const [gender, setGender] = useState("male");
     const [python, setPython] = useState(false);
     const [java, setJava] = useState(false);
     const [js, setJs] = useState(false);
     const [msg, setMsg] = useState("");
     const [sending, setSending] = useState(false);
     const [btnText, setBtnText] = useState("Submit");

     const hName = (event) => { setName(event.target.value); }
     const hPhone = (event) => { setPhone(event.target.value); }
     const hGender = (event) => { setGender(event.target.value); }
     const hPython = (event) => { setPython(event.target.value); }
     const hJava = (event) => { setJava(event.target.value); }
     const hJs = (event) => { setJs(event.target.value); }

 
     const check_and_mail = (event) => {
           event.preventDefault();


           if(name === "")
           {
              toast.error("name shud not be empty", {autoClose:2000});
              setMsg("");
              rName.current.focus();
              return;
           }

           if(phone === "")
           {
              toast.error("please enter phone number", {autoClose:2000});
              setMsg("");
              rPhone.current.focus();
              return;
           }
         
           let language = "";
           if (python)
                   language += "Python";
           if (java)
                   language += "Java";
           if (js)
                   language += "JavaScript";

           setSending(true);
           setBtnText("Emailing your enquiry");
           let data = {"name":name, "phone":phone, "gender":gender, "language":language};

           emailjs.send(
                   "service_112233",
                   "template_889900",
                   data,
                   {
                        publicKey:"d2HrluaIj3UWjq2yu"
                   }
           )
           .then(res => {
                      setMsg("we will be back to uh");
                      setSending(false);
                      setBtnText("Submit");
                      setName("");
                      setPhone("");
                      setGender("male");
                      setPython(false);
                      setJava(false);
                      setJs(false);
                      rName.current.focus();
           })
           .catch(err => {
                      setMsg("email issue " + err);
           });
           setMsg(m);
           
     }
     return(
     <>
              <h1> Enquiry App </h1>
              <ToastContainer/>
              <div className="fc">
              <form onSubmit={ check_and_mail }>
                    <label> Name </label>
                    <br/>
                    <input type="text"
                           placeholder="Enter Name"
                           ref={ rName }
                           onChange = { hName }
                           value={ name }
                    />
                    <br/><br/>
                    <label> Phone </label>
                    <br/>
                    <input type="number"
                           placeholder="Enter Phone Number"
                           ref={ rPhone }
                           onChange = { hPhone }
                           value={ phone }
                    />
                    <br/><br/>

                    <label> Select Gender </label>
                    <br/>
                    <input type="radio"
                           name="gender"
                           value="male"
                           defaultChecked = {true}
                           onChange = { hGender }
                           checked = { gender === "male" }
                    />Male
                    <input type="radio"
                           name="gender"
                           value="female"
                           onChange = { hGender }
                    />Female
                    <br/><br/>
                    <label> Select Language </label>
                    <br/>
                    <input type="checkbox"
                           onChange={ hPython }
                           checked={ python }
                    />Python
                    <input type="checkbox"
                           onChange={ hJava }
                           checked={ java }
                    />Java
                    <input type="checkbox"
                           onChange={ hJs }
                           checked={ js }
                    />JavaScript
                    <br/><br/>
                    <input type="submit"
                           value={btnText}
                           disabled={ sending }
                    />
              </form>
              </div>
                    <h2> { msg }</h2>
     </>
     );
}
export default Enquiry;













