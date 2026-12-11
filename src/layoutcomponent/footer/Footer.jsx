import { useContext  } from "react";
import { MyContext } from "../../components/MyContext";
import {useNavigate} from 'react-router-dom'

import FooterSt from '../footer/FooterSt.module.css';


import warehousewaves from "../../assets/warehouse_waves.jpg";

import { IoLogoAngular } from "react-icons/io";
import { MdSupportAgent } from "react-icons/md";
import { FaRegAddressCard,FaDiscord,FaFacebook,FaReddit    } from "react-icons/fa";
import { FaCalendarDay,FaSquareXTwitter  } from "react-icons/fa6";


const Footer = ()=>{


    //functions-------

    //context storage
 const { setheaderToggle } = useContext(MyContext);
 const { setheaderforInfoHeadtext } = useContext(MyContext);
const { setheaderforInfoSubtext } = useContext(MyContext);

   //navigator
   const navigator = useNavigate();



    //social Icon (clickable external links)

    const socialIcondes=[
        {icon:<a href = "https://discord.com"><FaDiscord color="green" size={40} /></a>},
        {icon:<a href = "https://www.facebook.com"><FaFacebook color="green" size={40}/></a>},
        {icon:<a href = "#"><FaSquareXTwitter color="green" size={40}/></a>},
        {icon:<a href = "#"><FaReddit color="green" size={40}/></a>}
    ]


    const redirectorFunc=(e,redirectlink)=>{
        
        e.preventDefault();
        setheaderToggle("headerforinfo")
        window.scrollTo({ top: 0, behavior: "smooth" })
        

         switch(redirectlink){

            case "developer":
            setheaderforInfoHeadtext("Developer")
            setheaderforInfoSubtext("Developer information and Achievements")
            navigator("/developer")
            break

            case "privacy":
            setheaderforInfoHeadtext("Privacy Policy")
            setheaderforInfoSubtext("Developer information and Achievements")
            navigator("/privacy")
            break

            case "termservice":
            setheaderforInfoHeadtext("Terms of Service")
            setheaderforInfoSubtext("Developer information and Achievements")
            break

            case "producttrack":
            setheaderforInfoHeadtext("Product Tracking")
            setheaderforInfoSubtext("Developer information and Achievements")
            break

            case "supplierpartner":
            setheaderforInfoHeadtext("Supplier Partner")
            setheaderforInfoSubtext("Developer information and Achievements")
            break

            case "reports":
            setheaderforInfoHeadtext("Reports")
            setheaderforInfoSubtext("Developer information and Achievements")
            break

            default:
                //err
            setheaderforInfoHeadtext("Nulling")
            setheaderforInfoSubtext("Null")
            console.log("error Redirecting Link")


         }


    }

     //rendering links with function
    const quickLinksdes=[
        {link:<a href = "" >Developer &ensp; {">"}</a>,action:(e)=>redirectorFunc(e,"developer")},
        {link: <a href = "" >Privacy Policy &ensp; {">"} </a>,action:(e)=>redirectorFunc(e,"privacy")},
        {link:  <a href = "" >Terms of Service &ensp; {">"} </a>,action:(e)=>redirectorFunc(e,"termservice")}
    ]

    const inventorydes=[
        {link: <a href = "">Product Tracking &ensp; {">"}</a>,action:(e)=>redirectorFunc(e,"producttrack")},
        {link: <a href = "">Supplier Partner &ensp; {">"}</a>,action:(e)=>redirectorFunc(e,"supplierpartner")},
        {link: <a href = "">Reports &ensp; {">"}</a>,action:(e)=>redirectorFunc(e,"reports")}
    ]




    return(

        <>

        <footer>

            <div className={FooterSt.container}>

              <div className={FooterSt.generalCon}>
                {/* information */}

                <div className={FooterSt.infoCon}>

                    <div className={FooterSt.socials}>
                        <div className = {FooterSt.logoCon}>
                        <IoLogoAngular size={50} />
                        <h2>website</h2>
                        </div>
                     <a>Follow us for more Updates!</a>
                   
                       <div className={FooterSt.socialiconCon}>
                        {socialIcondes.map((item)=>(    
                      <div className={FooterSt.socialicon}>{item.icon}</div> 

                        ))}
                       </div>


                    </div>

                    <div className={FooterSt.quicklinks}>
                        <h2>Quick Links</h2>
                        <hr/>

                        {quickLinksdes.map((item)=>(
                            <>
                         <span onClick={item.action}>{item.link}</span>
                            </>
                        ))}
                    </div>

                    <div className={FooterSt.inventory}>
                         <h2>Inventory</h2>
                        <hr/>

                        {inventorydes.map((item)=>(
                            <>
                          <span onClick={item.action}>{item.link}</span>
                            </>
                        ))}
                    </div>
                    <div className={FooterSt.contact}>
                         <h2>Contact</h2>
                        <hr/>
                        <div className={FooterSt.contactlogo}><MdSupportAgent color='green' size={30} /><h3 href = "#">support@website.com</h3></div>
                        <div className={FooterSt.contactlogo}><FaRegAddressCard color='green' size={30} /><h3 href = "#">General Trias, Cavite</h3></div>
                        <div className={FooterSt.contactlogo}><FaCalendarDay color='green' size={30} /><h3 href = "#">Monday - Friday Support</h3></div>
                    </div>

                </div>

            <img className={FooterSt.gradientwarehouse} src={warehousewaves}/>

             </div>
                {/* copyright */}

                 <div className={FooterSt.copyrightCon}>
                    <a>2026 Website All Rights reseved</a>
                    <a>Mark Clarence Nieva</a>
                </div>
                 
            </div>

          
        </footer>


        </>
    )
}

export default Footer;