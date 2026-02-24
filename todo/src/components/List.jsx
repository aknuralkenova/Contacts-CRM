import { useState } from "react";
import styled from 'styled-components';

const MyList = styled.ul`
    list-style: none;
    padding: 0;
`

const ListItem = styled.li`
    padding: 10px 0;
`;

const Button = styled.button``


function List({ items, title = 'Todo list' }) {

  let [selectedIndex, setSelectedIndex] = useState(0);
  // const message = goods.length === 0 ? <p>No goods</p> : null;

  const getMessage = () => {
    return items.length === 0 && <p>No goods</p>;
  }

  // if (goods.length === 0) return (
  //   <>
  //     <h4>List of goods</h4>
  //     <p>No goods</p>
  //   </>
  // )

  const handleClick = (index) => {
    console.log(index);
    // selectedIndex = index;
    setSelectedIndex(index)
    console.log('Selected index: ', selectedIndex);
  }

  return (
      <>
        <h4>{ title } { selectedIndex }</h4>
        {/*{ goods.length === 0 && <p>No goods</p> }*/}
        { getMessage() }
        <MyList className="list-group">
          {
            items.map(
              (item, index) => (
                <ListItem className={index === selectedIndex ? 'list-group-item active' : 'list-group-item'}
                    key={item}
                    onClick={() => handleClick(index)}
                >
                  { index + 1 } - { item }
                </ListItem>
              )
            )
          }
        </MyList>
      </>
  )
}

export default List;
