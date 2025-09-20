import React from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri: 'https://roadstar-academy.lovable.app' }}
        style={{ flex: 1 }}
        scalesPageToFit={false}  // Zakáže automatické přizpůsobení velikosti stránky
        javaScriptEnabled={true} // Povolení JavaScriptu
        injectedJavaScriptBeforeContentLoaded={`(function() {
           var meta = document.createElement('meta');
           meta.name = "viewport";
           meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
           document.getElementsByTagName('head')[0].appendChild(meta);
         })();`}  // Zakáže zoomování přidáním meta tagu
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});