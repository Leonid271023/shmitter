import Avatar from "./Avatar.jsx";

const Stats = ({user,stats,changeAvatar}) => {
    return (
        <div className={'user-stats'}>
            <div>
                <Avatar chageAvatar={changeAvatar} user={user}/>
                {user.name}
            </div>
            <div className={'stats'}>
                <div>{stats.followers}</div>
                <div>{stats.following}</div>
            </div>
        </div>
    );
};

export default Stats;