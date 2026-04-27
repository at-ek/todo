import { FiPlus } from "react-icons/fi";


const GroupForm = (
    {
        groupFormOpen,
        groupFormOpenTab,
        addGroupName,
        setAddGroupName,
        addGroup
    }
) => {
    const submitNewGroupData = (e) => {
        e.preventDefault();
        addGroup(addGroupName);
    }

    return (
        <div className='group-form'>
            <h2>
                <p>Add Group</p>
                <button onClick={groupFormOpenTab}><FiPlus className={`toggle ${groupFormOpen ? 'active' : ''}`}/></button>
            </h2>
            <form className={groupFormOpen === true ? 'open' : ''} onSubmit={submitNewGroupData}>
                <div className="parts">
                    <input type="text" value={addGroupName} onChange={(e) => setAddGroupName(e.target.value)}/>
                    <button type='submit'><FiPlus className="add"/></button>
                </div>
                <p className="notice">※グループ名は8文字以内で作成してください</p>
            </form>
        </div>
    )

}

export default GroupForm;