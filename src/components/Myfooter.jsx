import React from "react";
import {
  Footer,
  FooterBrand,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
  TextInput 
} from "flowbite-react";
import {BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";

const Myfooter=()=>{
    return(
        <div className="">
            <Footer container>
                <div className="w-full px-25 mt-5 ml-2 mr-2">
                    <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
                    <div className="space-y-6 mb-8">
                        <FooterBrand
                        href="/"
                        src="/src/assets/Icon.png"
                        alt="Nexcent Logo"
                        name="Nexcent"
                        />
                        <div>
                            <p className="text-white mb-1">Copyright © 2020 Nexcent ltd.</p>
                            <p className="text-white">All rights reserved</p>
                        </div>
                        <div className="w-full sm:flex sm:items-center sm:justify-between">
                    <div className="pt-5  flex space-x-6 sm:mt-0 sm:justify-center">
                        <FooterIcon href="#" icon={BsFacebook} />
                        <FooterIcon href="#" icon={BsInstagram} />
                        <FooterIcon href="#" icon={BsTwitter} />
                        <FooterIcon href="#" icon={BsGithub} />
                    </div>
                    </div>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
                        <div>
                        <FooterTitle title="Company" />
                        <FooterLinkGroup col>
                            <FooterLink href="#">About us</FooterLink>
                            <FooterLink href="#">Blog</FooterLink>
                            <FooterLink href="#">Contact us</FooterLink>
                            <FooterLink href="#">Pricing</FooterLink>
                            <FooterLink href="#">Testimonals</FooterLink>
                        </FooterLinkGroup>
                        </div>
                        <div>
                        <FooterTitle title="Support" />
                        <FooterLinkGroup col>
                            <FooterLink href="#">Help center</FooterLink>
                            <FooterLink href="#">Terms of servoce</FooterLink>
                            <FooterLink href="#">Legal</FooterLink>
                            <FooterLink href="#">Privacy policy</FooterLink>
                            <FooterLink href="#">Status</FooterLink>
                        </FooterLinkGroup>
                        </div>
                        <div>
                        <FooterTitle title="Stay up to date" />
                        <FooterLinkGroup col>
                            <TextInput id="email1" type="email" placeholder="Your email adress" />
                        </FooterLinkGroup>
                        </div>
                    </div>
                    </div>
                    
                </div>
            </Footer>
        </div>
    )
}

export default Myfooter