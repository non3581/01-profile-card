import "./ProfileCard.css";

const profileCard = () => {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://scontent.fkkc1-1.fna.fbcdn.net/v/t39.30808-6/597385987_2291484681357054_8828432156017394703_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=ExUo0h9t0UUQ7kNvwHTI6FQ&_nc_oc=Adl_dHHJikZV_h2gP40aUCFgEu-Pci32A3MSsIK0w3TTfbhLeREYnWKGtegtY9Ur5OI&_nc_zt=23&_nc_ht=scontent.fkkc1-1.fna&_nc_gid=Dncupoy7lcrTkv8NioZNeA&oh=00_AfnW1z3bVGgHAEdDmrIZffHm3uKa2IwQ4rphpDnS7BIfdQ&oe=6944609B"
          alt="Profile"
          className="profile-image"
        />
        <h2 className="profile-name">Ratchanon Wongkhamchan</h2>
        <p className="profile-bio">A business owner and Web Developer</p>
        <div className="profile-links">
          <a target="_blank" href="https://www.facebook.com/badendgg3581/">
            <button className="fb">Facebook</button>
          </a>
          <a target="_blank" href="https://www.instagram.com/cya_3581/">
            <button className="ig">Instagram</button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default profileCard;
