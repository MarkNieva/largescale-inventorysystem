
import PrivacyPageSt from '../privacypolicy/PrivacyPageSt.module.css';;

const PrivacyPage=()=>{

    return(
        <>
        <div className={PrivacyPageSt.container}>

            <div className={PrivacyPageSt.privacyCon}>

                <span>
                <h1>Information We collect</h1>
                <hr/>
                </span>

               

                 <span>
                <h1>How we use it</h1>
                <hr/>
                </span>

                 <p> * Provide stock tracking and low-stock alerts.<br/>
                * Send service messages, such as password resets.<br/>
              * Find and fix problems, and plan new features.<br/>
                * We never sell your data, and we don't use it for advertising.</p>

                 <span>
                <h1>Sharing</h1>
                <hr/>
                </span>

                  <p>We share data only with providers who host or support the service, such as cloud storage and email delivery. They may use it only to serve us. We also share it if the law requires.</p>

                 <span>
                <h1>Retention</h1>
                <hr/>
                </span>

                  <p>We keep account and inventory data while your account is active. After you close it, we delete the data within 90 days, except records we must keep for legal or tax reasons.</p>

                 <span>
                <h1>Security</h1>
                <hr/>
                </span>

                    <p>Data is encrypted in transit and at rest. Access is limited by role, and we review access logs regularly. No system is perfectly secure, so please use a strong, unique password.</p>

                 <span>
                <h1>Your Rights</h1>
                <hr/>
                </span>

                   <p>* See the data we hold about you.<br/>
                     * Correct or delete it.<br/>
                    * Export your inventory records.<br/>
                   * Withdraw consent for optional usage tracking.<br/><br/>
                  Send a request to the address below and we will reply within 30 days.</p>
                 <span>
                <h1>Contact</h1>
                <hr/>
                </span>

                  <p>Questions about this policy? Email privacy@website.com. We post any changes here and update the date at the top.</p>

               
            </div>
        </div>
        </>
    )
}

export default PrivacyPage;