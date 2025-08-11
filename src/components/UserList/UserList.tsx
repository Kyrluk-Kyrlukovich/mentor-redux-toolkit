// UserList.tsx
import React from 'react';
import classes from './UserList.module.css';
import {IUser} from "@/models/IUser";

interface UserListProps {
    users: IUser[];
}

const UserList: React.FC<UserListProps> = ({users}) => (
    <ul className={classes.userList}>
        {users.map(user => (
            <li key={user.id} className={classes.userListItem}>
                <div className={classes.userListAvatar} aria-hidden="true">
                    {user.name.charAt(0)}
                </div>
                <div className={classes.userListInfo}>
                    <div className={classes.userListName}>{user.name}</div>
                    <a href={`mailto:${user.email}`} className={classes.userListEmail}>
                        {user.email}
                    </a>
                </div>
            </li>
        ))}
    </ul>
);

export default UserList;
