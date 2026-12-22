import { Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";
//  นำเข้า state
import { useState } from "react";
// นำเข้า ตัวเปลี่ยนหน้า
import { useRouter } from "expo-router";

export default function Index() {

  const router = useRouter()

  // BMI = นำ้หนัก / (สูง * สูง)
  // output = input1 / (input2 * input2)

  // กลไกการทำงาน, ประกาศตัว, คำนวณ
  //.    ชื่อสเตท, ใช้แก้ค่าสเตท           ค่าเริ่มต้น
  const [weight, setWeight] = useState('0') // weight = 80 ผิด, setweight(80) ถูก
  const [height, setHeight] = useState('0')
  const [bmi, setBmi] = useState(0)

  function calculateBMI(){
    const w = parseFloat(weight)
    const h = parseFloat(height)

    const result = w / (h * h)

    setBmi(result)
  }

  // สร้างหน้าจอ
  return (
    <View style={styles.container}>
      <Text>คำนวณ BMI</Text>

      <Text>นำ้หนัก {weight} กก. ความสูง {height} ม.</Text>

      <Text>BMI เท่ากับ {bmi.toFixed(2)}</Text>

      <Text>นำ้หนัก (กก.)</Text>
      <TextInput
        style={styles.input}
        placeholder="กรุณากรอกนำ้หนัก"
        placeholderTextColor="grey"
        value={weight}
        onChangeText={setWeight}
      />

      <Text>ความสูง (ม.)</Text>
      <TextInput
        style={styles.input}
        placeholder="กรุณากรอกความสูง"
        placeholderTextColor="grey"
        value={height}
        onChangeText={setHeight}
      />

      <TouchableOpacity onPress={calculateBMI}>
        <Text>คำนวณ</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={()=> router.push('/page2')}>
        <Text>ไปหน้าที่ 2</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap:10
  },
  input:{
    backgroundColor:"lightyellow",
    padding: 10,
    width:"80%",
    borderWidth:1,
    borderColor:"orange",
    borderRadius:16
  } 
});
