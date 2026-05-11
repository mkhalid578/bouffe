import {View, Text} from 'react-native'

interface Props {
    halal_status: string
}
export const HalalStatus = ({halal_status}:Props) => {
    return (
        <View>
            <Text>{halal_status}</Text>
        </View>
    );
}