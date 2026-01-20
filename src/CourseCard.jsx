import React, { Component } from 'react';
import './CourseCard.css';
class CourseCard extends Component {
    render() {
        const {data}=this.props;
        const BASEURL = import.meta.env.BASE_URL;
        return (
            <div className='CourseCard'>
                <img src={BASEURL+data.img} alt={data.name} />
                <h3>{data.name}</h3>
                <p>
                    <span>Duration -</span>
                    <span>{data.duration}</span>
                </p>
                <p>
                    <span>Course fee -</span>
                    <span>{data.price}</span> 
                </p>
            </div>
        );
    }
}

export default CourseCard;
