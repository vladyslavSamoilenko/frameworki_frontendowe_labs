function ProfileParagraph({label, title}) {
    return (  
        <div>
            <li className="list-group-item d-flex justify-content-between align-items-center py-2">
                <span className="text-secondary">{label}</span>
                <span className="fw-semibold text-break">{title}</span>
            </li>
        </div>
    );
}
    
export default ProfileParagraph;