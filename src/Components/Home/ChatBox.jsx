import React , {useState , useEffect} from "react";

import user1 from '../../assets/images/avatars/male-01.jpg';
import user2 from '../../assets/images/avatars/male-02.jpg';
import user3 from '../../assets/images/avatars/male-03.jpg';
import user4 from '../../assets/images/avatars/male-04.jpg';
import user5 from '../../assets/images/avatars/male-05.jpg';
import user6 from '../../assets/images/avatars/male-06.jpg';
import user7 from '../../assets/images/avatars/male-07.jpg';
import user8 from '../../assets/images/avatars/female-08.jpg';
import user9 from '../../assets/images/avatars/female-03.jpg';
import user10 from '../../assets/images/avatars/female-10.jpg';
import user11 from '../../assets/images/avatars/brian-hughes.jpg';
import user12 from '../../assets/images/avatars/male-08.jpg';
import user13 from '../../assets/images/avatars/male-09.jpg';
import user14 from '../../assets/images/avatars/female-04.jpg';
import user15 from '../../assets/images/avatars/male-10.jpg';


const ChatBox = () => {


    
      const usersChat = [
        {
          image: user1,
          lastSeen: 'Online',
          email: "sgRome@Hmail.com",
          username: "Ganesh",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user2,
          lastSeen: 'Last Seen 4h ago',
          email: "Dove@gamil.com",
          username: "John Doe",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user3,
          lastSeen: 'Online',
          email: "Statham01@gmail.com",
          username: "Jason Statham",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user4,
          lastSeen: 'Last Seen 2h ago',
          email: "swatch@gmail.com",
          username: "Arnold",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user5,
          lastSeen: 'Online',
          email: "Spidey@Hmail.com",
          username: "Andrew Garfeild",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },    
        {
          image: user6,
          lastSeen: 'Last Seen 1h ago',
          email: "Peter@Hmail.com",
          username: "Tobey Maguire",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user7,
          lastSeen: 'Online',
          email: "Parker@Hmail.com",
          username: "Tom Holland",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user8,
          lastSeen: 'Online',
          email: "Wednesday@Netflix.com",
          username: "Jenna Ortega",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user9,
          lastSeen: 'Online',
          email: "Millie@stranger.com",
          username: "Millie Bobby",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user10,
          lastSeen: 'Online',
          email: "taylorSwift@Singer.com",
          username: "Taylor Swift",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user11,
          lastSeen: 'Last Seen 6h ago',
          email: "will@pirsuit.com",
          username: "Will Smith",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user12,
          lastSeen: 'Online',
          email: "tom@impossible.com",
          username: "Tom Cruise",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user13,
          lastSeen: 'Online',
          email: "henry@superMan.com",
          username: "Henry Cavilli",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user14,
          lastSeen: 'Online',
          email: "charlize@beauty.com",
          username: "Charlize",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        },
        {
          image: user15,
          lastSeen: 'Online',
          email: "robert@iron.com",
          username: "Robert",
          userId: "#Ea253260Ed",
          joinedAt: "03-02-2022",
          messages: [],
        }
      ]

    const [totalUserData , setTotalUserData] = useState(usersChat);
    const [selectedChat, setSelectedChat] = useState(usersChat[0]);
    const [searchValue ,  setSearchValue] = useState('')
    const [newMessage, setNewMessage] = useState('');

    
      useEffect(() => {
        setTotalUserData(usersChat)
      }, [])
    
    
      
    
    
    
      const handlerSearch = (value) => {
        setSearchValue(value);
        if (value === "" || value === null) {        
            setTotalUserData(selectedChat)       
        } else {
          const filteredData = selectedChat.filter((item) => 
            item.email.toLowerCase().includes(value.toLowerCase()) || 
            item.name.toLowerCase().includes(value.toLowerCase())
          );
          setTotalUserData(filteredData);
        }
      };
      
    
      const handleInputChange = (e) => {
        setNewMessage(e.target.value);
      };
    
      const handleSendMessage = () => {
        if (newMessage.trim() === '') return;
      
        const updatedUsers = totalUserData.map(user => 
          user.email === selectedChat.email ? { ...user, messages: [...user.messages, newMessage] } : user
        );
      
        setTotalUserData(updatedUsers);
        setSelectedChat({ ...selectedChat, messages: [...selectedChat.messages, newMessage] });
        setNewMessage('');
      };
    
    
      
      const numbersOnlyInput = (e) => {
        var key = e.key;
        var regex = /[0-9]|\./;
        if (!regex.test(key)) {
          e.preventDefault();
        }
        else {
          console.log("You pressed a key: " + key);
        }
      }
    


  return (
    <div className="chat-room-section rounded-3xl w-11/12 mx-auto overflow-hidden">
      <div className="chat-room-section-inner border rounded-3xl shadow-xl bg-white">
        <div className="grid grid-cols-12">
          <div className="col-span-4 border-r border-r-gray-200">
            <div className="left-column-admin-sec-fixed-state relative">
              <div className="admin-secfixed-inner bg-white rounded-b-3xl shadow-2xl py-3 px-3">
                <div className="admin-user-det-sec flex items-center gap-4">
                  <div className="admin-image w-fit relative">
                    <img
                      className="w-[60px] h-[60px] rounded-full"
                      src={user1}
                      alt=""
                    />
                    <div className="dot bg-green-400 h-3 w-3 rounded-full absolute bottom-0 right-1"></div>
                  </div>
                  <div className="admin-details">
                    <p className="font-Manrope text-lg">Spidey_01</p>
                    <p className="text-sm font-Manrope text-gray-500">
                      Admin@parker.com
                    </p>
                  </div>
                  {/* <div className="add-user-section absolute top-5 right-5 ">
                                      <button className='relative group w-10 h-10 flex items-center justify-center rounded-full bg-greenYellow' onClick={addUser}>
                                          <i className='bi bi-person-add text-homeblack'></i> 
                                      </button>                               
                                      </div> */}
                </div>
                <div className="bottom-search-bar relative mt-4">
                  <input
                    type="text"
                    onChange={(e) => {
                      handlerSearch(e.target.value);
                      setSearchValue(e.target.value);
                    }}
                    placeholder="Search People Here.."
                    className="outline-none shadow-none w-full px-4 py-2 rounded-xl border-gray-300 font-Manrope font-semibold"
                  />
                  <div className="searchicon absolute top-2 right-4">
                    <i className="bi bi-search"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className="left-column-user h-[350px] overflow-hidden overflow-y-auto">
              {totalUserData.map((items, index) => {
                return (
                  <div
                    className="user-namer-card px-4 py-4 border-b border-b-gray-200 flex items-center gap-5 bg-white hover:bg-gray-200 duration-300 cursor-pointer"
                    onClick={() => setSelectedChat(items)}
                    key={index}
                  >
                    <div className="userimage-sec">
                      <img
                        className="w-10 h-10 rounded-full"
                        src={items.image}
                        alt=""
                      />
                    </div>
                    <div className="user-details">
                      <div className="useremail">
                        <p className="font-Manrope text-sm">{items.email}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col-span-8">
            <div className="right-side-inner-section h-full flex flex-col justify-between">
              <div className="right-side-column-user-header py-3 px-4 border-b border-b-gray-300">
                <div className="right-side-top-bar">
                  <div className="top-user-section-details flex items-center gap-4">
                    <div className="userimage w-fit relative">
                      <img
                        src={selectedChat.image}
                        className="w-16 h-16 rounded-full"
                        alt=""
                      />
                      <div
                        className={`dot h-3 w-3 rounded-full absolute bottom-1 outline outline-white right-1 ${
                          selectedChat.lastSeen === "Online"
                            ? "bg-green-400"
                            : "bg-orange-400"
                        }`}
                      ></div>
                    </div>
                    <div className="user-namer-section">
                      <p className="font-Manrope text-lg ">
                        {selectedChat.email}
                      </p>
                      <p className="font-Manrope text-gray-500 text-sm">
                        {selectedChat.lastSeen}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="right-side-middel-section">
                <div className="message-section-bottom w-full flex items-end overflow-hidden">
                  <div className="usermessages h-[350px] px-4 overflow-y-scroll py-2 w-full">
                    <ul className="mt-auto">
                      {selectedChat?.messages.map((message, index) => (
                        <li key={index} className="mt-2">
                          <div className="messages-sec w-fit ml-auto text-end">
                            <p className="font-Manrope text-base px-4 py-2 rounded-full bg-red-400 text-white">
                              {message}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="right-side-bottom-searcher px-4 py-3 border-t border-gray-200">
                <div className="bottom-search-inner">
                  <div className="message-input relative w-full">
                    <input
                      type="text"
                      placeholder="Send Message ..."
                      value={newMessage}
                      onChange={handleInputChange}
                      className="px-4 py-2 w-full font-Manrope border-homeblack border text-base rounded-full"
                    />
                    <div className="send-icon absolute top-[5px] right-[6px]">
                      <button
                        type="button"
                        onClick={handleSendMessage}
                        className="w-8 h-8 grid place-items-center rounded-full "
                      >
                        <i className="text-white bi bi-send"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
