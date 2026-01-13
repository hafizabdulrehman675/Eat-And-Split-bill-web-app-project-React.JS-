import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];
export default function App() {
  const [addFriend, setAddFriend] = useState(false);
  // console.log(addFriend);
  const [friends, setFriends] = useState(initialFriends);
  function handleNewFriends(newFriend) {
    setFriends((friends) => [...friends, newFriend]);
  }
  function handleUpdateBalance(id, curBalance) {
    setFriends(
      friends.map((friend) =>
        friend.id === id
          ? { ...friend, balance: friend.balance + curBalance }
          : friend
      )
    );
  }
  function handleDeleteFriend(id) {
    setFriends(friends.filter((friend) => id !== friend.id));
  }
  const [curSelect, setCurSelect] = useState(null);
  const curFriend = friends[curSelect];
  // console.log(curFriend);
  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={friends}
          curSelect={curSelect}
          onCurSelect={setCurSelect}
          onAddFriend={setAddFriend}
          onDeleteFriend={handleDeleteFriend}
        ></FriendList>
        {addFriend && (
          <FormAddFriend onNewFriend={handleNewFriends}></FormAddFriend>
        )}

        <Button
          onClick={() => {
            setAddFriend(!addFriend);
            setCurSelect(null);
          }}
        >
          {addFriend ? "Close" : "Add Friend"}
        </Button>
      </div>
      {(curSelect === 0 || curSelect) && (
        <FormSplitBill
          curFriend={curFriend}
          OnUpdateBalance={handleUpdateBalance}
          onCurSelect={setCurSelect}
          key={curFriend.id}
        ></FormSplitBill>
      )}
    </div>
  );
}
function FriendList({
  friends,
  curSelect,
  onCurSelect,
  onAddFriend,
  onDeleteFriend,
}) {
  // const friends = initialFriends;
  return (
    <ul>
      {friends.map((friend, i) => (
        <Friend
          num={i}
          friend={friend}
          key={friend.id}
          curSelect={curSelect}
          onCurSelect={onCurSelect}
          onAddFriend={onAddFriend}
          onDeleteFriend={onDeleteFriend}
        ></Friend>
      ))}
    </ul>
  );
}
function Friend({
  friend,
  curSelect,
  onCurSelect,
  num,
  onAddFriend,
  onDeleteFriend,
}) {
  const select = num === curSelect;
  function handleSelection() {
    onCurSelect(select ? null : num);
    onAddFriend(false);
  }
  return (
    <li className={select ? "selected" : ""}>
      <h3>{friend.name}</h3>

      <img src={friend.image} alt={friend.name}></img>

      {friend.balance > 0 ? (
        <p className="green">
          {friend.name} owes you {friend.balance}$
        </p>
      ) : friend.balance < 0 ? (
        <p className="red">
          You owe {friend.name} {Math.abs(friend.balance)}$
        </p>
      ) : (
        <p>You and {friend.name} are even</p>
      )}

      <Button onClick={handleSelection}>{select ? "close" : "select"}</Button>
      <button
        className="close-btn"
        onClick={() => {
          const confirmed = window.confirm(
            `Are you sure to delete ${friend.name} from list`
          );
          if (confirmed) onDeleteFriend(friend.id);
        }}
      >
        ❌
      </button>
      {/* <Button>✖️</Button> */}
    </li>
  );
}
function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}
function FormAddFriend({ onNewFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48?u=");
  const id = crypto.randomUUID();
  function handleSubmitAddFriend(e) {
    e.preventDefault();
    if (!name || !image) return;
    const newFriend = {
      name,
      image: image + id,
      id,
      balance: 0,
    };
    onNewFriend(newFriend);
    setName("");
    setImage(image);
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmitAddFriend}>
      <label>🧑‍🤝‍🧑 Friend name</label>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
      <label>🖼️ Image URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      ></input>
      <Button>Add</Button>
    </form>
  );
}
function FormSplitBill({ curFriend, OnUpdateBalance, onCurSelect }) {
  const [bill, setbill] = useState("");
  const [yourBill, setYourBill] = useState("");
  const [payBill, setPayBill] = useState("you");
  const friendExpence = yourBill === "" ? bill : bill - yourBill;
  // const [splitBill,setSplitBill]=useState(0)
  let splitBill;
  // if (payBill === "you") splitBill = curFriend.balance - (bill - yourBill);
  // if (payBill === "you") splitBill = bill - yourBill - curFriend.balance;
  // if (payBill === "friend") splitBill = curFriend.balance - yourBill;
  if (payBill === "you") splitBill = friendExpence;
  if (payBill === "friend") splitBill = -yourBill;
  function handleSubmitSplitBill(e) {
    e.preventDefault();
    if (!bill || !yourBill) return;
    OnUpdateBalance(curFriend.id, splitBill);
    setbill("");
    setYourBill("");
    onCurSelect(null);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmitSplitBill}>
      <h2>SPLIT A BILL WITH {curFriend.name}</h2>
      <label>💰 Bill Value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setbill(Number(e.target.value))}
      ></input>
      <label>🫵 Your Expense</label>
      <input
        type="text"
        value={yourBill}
        onChange={(e) => {
          if (e.target.value <= bill) setYourBill(Number(e.target.value));
        }}
      ></input>
      <label>🙍‍♂️ {curFriend.name}'s Expense</label>
      <input type="text" disabled value={friendExpence}></input>
      <label>🤑 Who is paying the bill</label>
      <select value={payBill} onChange={(e) => setPayBill(e.target.value)}>
        <option value="you">You</option>
        <option value="friend">{curFriend.name}</option>
      </select>
      <Button>Split Bill</Button>
    </form>
  );
}
// if you then friend.balance-friend expence(bill-yourBill)
//if friend then friend.balance-your expence
