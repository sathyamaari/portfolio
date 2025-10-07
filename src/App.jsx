import React from "react"
import "./App.css"
import image from "./assets/msimg.jpeg"
import html from "./assets/icons8-html-50.jpg"
import css from "./assets/icons8-css-100.jpg"
import js from "./assets/js.jpg"
import react from "./assets/react.svg"
import img from "./assets/empty.jpg"

function App(){
    return(
        <div className="container">
            <div className="header">
                <div className="name">
                    <img src={image} alt="" height={"100px"} width={"100px"} />
                    <h2>Sathya M</h2>
                </div>
                <div className="nav">
                    <ul className="ul-nav">
                        <li>Home</li>
                        <li>About</li>
                        <li>contact</li>
                        <li>Projects</li>
                    </ul>
                </div>
            </div>
            <div className="content">
                <h4>Hello👋</h4>
                <p>I'm Sathya! A Frontend Developer Building Awesome Webapps And Websites That Powers The Internet </p>
                <button className="b1">Project</button>
                <button className="b2">Contact</button>
            </div>
            <div className="abt">
                <h1>About😇</h1>
                <p>Here you will find more information about me, what I do, and list of my current skills in programming </p>
            </div>
            <div className="story">
                <h1>My Story😄</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sequi aut corporis odio repellendus? Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sequi aut corporis odio repellendus? Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sequi aut corporis odio repellendus? Lorem ipsum dolor sit amet </p> 
            <div className="btn">
                <button className="btn">Projects</button>
            </div>
            </div>
            <div className="skills">
                <h1>My Skills😎</h1>
                <button className="html">HTML</button>
                <button className="css">CSS</button>
                <button className="javascript">JAVASCRIPT</button>
                <button className="react">REACT</button>
            </div>
            <div className="icons">
                <div className="htmlicons">
                <img src={html} alt="" height={"120px"} width={"120px"} />
            </div>
<div className="cssicons">
    <img src={css} alt="" height={"120px"} width={"120px"}/>
</div>
<div className="jsicons">
    <img src={js} alt="" height={"100px"} width={"100px"}/>
</div>
<div className="reacticons">
    <img src={react} alt="" height={"100px"} width={"100px"}/>
</div>
            </div>
            <div className="projects">
                <h1>Projects💻</h1>
                <p>Here you will find some of the personal and clients projects that I created with the project details </p>

            
        <div className="empty1">
            <img src={img} alt="" height={"700px"} width={"700px"} />
        </div>
        <div className="pro1">
            <h1>Project Name</h1>
            <div className="para">
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sapiente aut corporis odio repellendus? Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
        </div>
        </div>
        <div className="buttons1">
            <button className="button1">Live Link</button>
            <button className="button2">Code Link</button>

        </div>
        <div className="empty2">
            <img src={img} alt="" height={"700px"} width={"700px"} />
        
        <div className="pro2">
            <h1>Project Name</h1>
            
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sapiente aut corporis odio repellendus? Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
        </div>
        
        <div className="buttons2">
            <button className="button3">Live Link</button>
            <button className="button4">Code Link</button>

        </div>
        </div>
        <div className="empty3">
            <img src={img} alt="" height={"700px"} width={"700px"} />
        
        <div className="pro3">
            <h1>Project Name</h1>
            <div className="para">
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sapiente aut corporis odio repellendus? Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
        </div>
        </div>
        <div className="buttons3">
            <button className="button5">Live Link</button>
            <button className="button6">Code Link</button>

        </div>
        </div>
        <div className="empty4">
            <img src={img} alt="" height={"700px"} width={"700px"} />
        
        <div className="pro4">
            <h1>Project Name</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error, aliquid! Itaque corrupti magnam fugiat mollitia labore magni saepe veritatis voluptatum alias fugit. Explicabo ducimus sapiente aut corporis odio repellendus? Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
        </div>
        <div className="buttons4">
            <button className="button7">Live Link</button>
            <button className="button8">Code Link</button>

        </div>
        </div>
        </div>
<div className="cont">
    <h1>contact📞</h1>
    <p>Feel free to Contact me by submitting the form below and I will get back to you as soon as possible</p>
    <div className="table">
        <label for="name" >NAME</label ><br />
        <input type="text" name="name" id="name" placeholder="ENTER NAME"  /><br /><br />
        <label for="email" >EMAIL</label><br />
        <input type="email" name="email" id="email" placeholder="ENTER EMAIL" /><br /><br />
        <label for="text" >MESSAGE</label><br />
        <input type="text" name="text" id="text" placeholder="ENTER YOUR MESSAGE"  /><br /><br />
<button className="submit">Submit</button>
        
    </div>
    <div className="footer">
        <ul className="ul-footer">
                        <li className="li-home">Home</li>
                        <li className="li-about">About</li>
                        <li className="li-contact">contact</li>
                        <li className="li-projects">Projects</li>
                        </ul>
                    <hr />
    </div>

</div>

        </div>
    )
}
export default App