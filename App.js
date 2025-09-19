import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { getContentUriAsync, downloadAsync, documentDirectory } from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";

export default function App() {

  const open = async () => {
    try {
      let path = "https://pdfobject.com/pdf/sample.pdf"
      let mimeType = "application/pdf"
      const res = await downloadAsync(path, documentDirectory + 'sample.pdf');
      const fileContentUri = await getContentUriAsync(res.uri);
      await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
        data: fileContentUri,
        flags: 1,
        type: mimeType,
      });
    } catch (error) {
      console.error(error);
      // [Error: Call to function 'ExponentFileSystem.getContentUriAsync' has been rejected.
      //   → Caused by: java.lang.IllegalArgumentException: Couldn't find meta-data for provider with authority com.hugoextrat.reprofilesystemandroid.FileSystemFileProvider]
    }
  };

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <Button title="Open" onPress={open} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
