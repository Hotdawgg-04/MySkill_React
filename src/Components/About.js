import React, { Component } from "react";
import { Fade } from "react-awesome-reveal";

class About extends Component {
    render() {
        if (!this.props.data) return null;

        const name = this.props.data.name;
        const profilepic = "images/" + this.props.data.image;
        const bio = this.props.data.bio;
        const street = this.props.data.adress.street;
        const city = this.props.data.adress.city;
        const state = this.props.data.adress.state;
        const zip = this.props.data.adress.zip;
        const phone = this.props.data.adress.phone;
        const email = this.props.data.adress.email;
        const resumeDownload = this.props.data.adress.resumedownload;

        return (
            <section id="about">
                <Fade duration={1000}>
                    <div className="row">
                        <div className="three columns">
                            <img
                                className="profile-pic"
                                src={profilepic}
                                alt="Nordic Giant Profile Pic"
                            />
                        </div>
                        <div className="nine columns main-col">
                            <h2>About Me</h2>
                            <p>{bio}</p>
                            <div className="row">
                                <div className="column contact-details">
                                    <h2> Contact Details</h2>
                                    <p className="adress">
                                        <span>{name}</span>
                                        <br />
                                        <span>
                                            {street}
                                            <br />
                                            {city} {state}, {zip}
                                        </span>
                                        <br />
                                        <span>{phone}</span>
                                        <br />
                                        <span>{email}</span>
                                    </p>
                                </div>
                                <div className="columns download">
                                    <p>
                                        <a href={resumeDownload} className="button">
                                            <i className="fa fa-download"></i>Download Resume
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Fade>
            </section >
        );

    }
}

export default About;