const Avatar = ({user, size,chageAvatar}) => {
    return (
        <img
            onClick={() => {
                const url = prompt('Enter new avatar URL');
                chageAvatar(url);
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar} alt={user.name} />

    );
};

export default Avatar;