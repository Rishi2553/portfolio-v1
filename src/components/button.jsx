import './button.css';
function CornerButton() {
    return (
        <>
       <div className="corner-btn top-left">
            <button>Contacts</button>
       </div>
       <div className="corner-btn top-right">
            <button>Projects</button>
       </div>
       <div className="corner-btn bottom-left">
            <button>Education</button>
       </div>
       <div className="corner-btn bottom-right">
            <button>Experience</button>
       </div>
       </>
    );
}

export default CornerButton;