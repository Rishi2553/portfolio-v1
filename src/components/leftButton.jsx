import CornerButtonGroup from './cornerButtonGroup';

function LeftCornerButton({ onSelect }) {
    return (
        <CornerButtonGroup
            onSelect={onSelect}
            buttons={[
                { id: 'contacts', className: 'top-left', label: 'Contacts' },
                { id: 'education', className: 'bottom-left', label: 'Education' },
            ]}
        />
    );
}

export default LeftCornerButton;