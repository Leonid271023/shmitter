import Avatar from "./Avatar.jsx";

const Navigation = ({user,changeAvatar}) => {
    return (
        <div className={'nav'}>
            <Avatar chageAvatar={changeAvatar} user={user} size={'small'}/>
        </div>
    );
};

export default Navigation;