// 한 번 받은 앱 파일을 휴대폰에 저장해 두고 다음부터는 바로 꺼내 써요.
// - FILES: 이 판에 들어 있는 모든 파일의 지문(내용이 바뀌면 지문도 바뀌어요). tools/build_web.sh → finish_web.py 가 채워요.
// - 저장할 때 '경로?h=지문'으로 적어 둬요. 그래서 켤 때 인터넷에 되묻지 않고, 새 판이 나와도 바뀐 파일만 새로 받아요.
// - 새 판은 뒤에서 다 받은 다음 바로 맡아요. 열려 있는 화면은 그대로 두고(다시 켜지 않아요), 다음에 켤 때 새 화면이 나와요.
//   켤 때 새 판이 있으면 그 자리에서 받아 바꾸는 일은 index.html이 해요.
const VERSION = '20261228225328';
const FILES = {"assets/AssetManifest.bin":"b31ed57a33d1","assets/AssetManifest.bin.json":"9642edd703d9","assets/FontManifest.json":"59dacd05bc5c","assets/assets/bakery/cook_joy.webp":"0fa936a8cee9","assets/assets/bakery/cook_smile.webp":"52d51c585638","assets/assets/bakery/cook_wow.webp":"90f0f8e35710","assets/assets/bakery/guest.webp":"0d16a73100c7","assets/assets/bakery/w00.webp":"e191eab741f1","assets/assets/bakery/w01.webp":"5ec1c230d2b9","assets/assets/bakery/w02.webp":"d21e2d72ef15","assets/assets/bakery/w03.webp":"310cea8d13f2","assets/assets/bakery/w04.webp":"147b90e6bb07","assets/assets/bakery/w05.webp":"72004e3eda53","assets/assets/bakery/w06.webp":"07e8b58ee815","assets/assets/bakery/w07.webp":"3cce20d1d3b9","assets/assets/bakery/w08.webp":"06884ef4922b","assets/assets/bakery/w09.webp":"7d79121d1b74","assets/assets/bakery/w10.webp":"4a8086f07c4b","assets/assets/bakery/w11.webp":"6ffb05f6505b","assets/assets/bakery/w12.webp":"f160762929f8","assets/assets/bakery/w13.webp":"62ea734fc1d5","assets/assets/bakery/w14.webp":"6eac881df955","assets/assets/bakery/w15.webp":"9dbee989b526","assets/assets/bakery/w16.webp":"5d4039db7921","assets/assets/bakery/w17.webp":"b33999394b29","assets/assets/bakery/w18.webp":"06f824e43214","assets/assets/bakery/w19.webp":"68aacb9c961a","assets/assets/bakery/w20.webp":"768a1af56f1d","assets/assets/bakery/w21.webp":"cbc2640d5697","assets/assets/bakery/w22.webp":"e1ceef2d0200","assets/assets/bakery/w23.webp":"9ad4837f48de","assets/assets/bakery/w24.webp":"3617a975b990","assets/assets/bakery/w25.webp":"e63fb8481c51","assets/assets/bakery/w26.webp":"c569219f8d3d","assets/assets/bakery/w27.webp":"2751e67396fb","assets/assets/bakery/w28.webp":"81c972d1b8ec","assets/assets/bakery/w29.webp":"3875a650ebaa","assets/assets/bakery/w30.webp":"b73fef111c88","assets/assets/bakery/w31.webp":"32ff453b7ad8","assets/assets/bakery/w32.webp":"736234f87b18","assets/assets/bakery/w33.webp":"415ef020fc4c","assets/assets/bakery/w34.webp":"215f8eb25a2e","assets/assets/bakery/w35.webp":"a2ceb5e1a257","assets/assets/bakery/w36.webp":"641e6c603058","assets/assets/bakery/w37.webp":"64e63cb0ce45","assets/assets/bakery/w38.webp":"ab175f64bb46","assets/assets/bakery/w39.webp":"b7ddfb311bad","assets/assets/bakery/w40.webp":"9eb81e3ce41f","assets/assets/bakery/w41.webp":"f7bf5f980f19","assets/assets/bakery/w42.webp":"d42c5424dd3b","assets/assets/bakery/w43.webp":"fca6339e829d","assets/assets/bakery/w44.webp":"098f7bf0c2ac","assets/assets/bakery/w45.webp":"8e54e83d455f","assets/assets/bakery/w46.webp":"d934f1e7bde2","assets/assets/bakery/w47.webp":"adb64bbbe2b6","assets/assets/content/c31-1.json":"1dee8311cf4a","assets/assets/content/c31-2.json":"d6c6d93e3d31","assets/assets/content/c31-3.json":"6bd59b3dc315","assets/assets/content/c31-4.json":"ff108c4c9249","assets/assets/content/c32-1.json":"79e8b2d852b4","assets/assets/content/c32-2.json":"98c278a1e383","assets/assets/content/c32-3.json":"68521f345f6e","assets/assets/content/c32-4.json":"45229e1ca7fa","assets/assets/content/c41-1.json":"3496c7bd2c86","assets/assets/content/c41-2.json":"01bf9687ffa1","assets/assets/content/c41-3.json":"8437bc7cc109","assets/assets/content/c41-4.json":"a08afb9d0fc9","assets/assets/content/c42-1.json":"b916e06bc820","assets/assets/content/c42-2.json":"fcbf8f57751c","assets/assets/content/c42-3.json":"60aeda74c4ff","assets/assets/content/c42-4.json":"089fc917b936","assets/assets/content/c51-1.json":"42c24446e511","assets/assets/content/c51-2.json":"e86f30d01356","assets/assets/content/c51-3.json":"b037e7d82383","assets/assets/content/c51-4.json":"c3287dec365b","assets/assets/content/c52-1.json":"2394b6d66b24","assets/assets/content/c52-2.json":"a90562a3ed36","assets/assets/content/c52-3.json":"d46a5d10eb1d","assets/assets/content/c52-4.json":"4a1ec356c5f8","assets/assets/content/c61-1.json":"77d7b0690a7f","assets/assets/content/c61-2.json":"ddac856acdc9","assets/assets/content/c61-3.json":"261d88494a7e","assets/assets/content/c61-4.json":"b36c84688e80","assets/assets/content/c62-1.json":"cd4c8359e55e","assets/assets/content/c62-2.json":"9f06731c57f1","assets/assets/content/c62-3.json":"f0db6ed9065b","assets/assets/content/c62-4.json":"2beb0e21c478","assets/assets/content/d31-1.json":"f83e54014200","assets/assets/content/d31-2.json":"bcc7709af37d","assets/assets/content/d31-3.json":"8740787ac677","assets/assets/content/d31-4.json":"77ede1f92b57","assets/assets/content/d32-5.json":"482b81dcda51","assets/assets/content/d32-6.json":"9e2c67b9b493","assets/assets/content/d32-7.json":"b254c64e8f3d","assets/assets/content/d32-8.json":"10cd3dd67137","assets/assets/content/d41-1.json":"4bed87993f50","assets/assets/content/d41-2.json":"37be95b44b2c","assets/assets/content/d41-3.json":"8c483279a339","assets/assets/content/d41-4.json":"73d6691ad8e9","assets/assets/content/d42-5.json":"4322a3479d36","assets/assets/content/d42-6.json":"d925933aad66","assets/assets/content/d42-7.json":"b0d7dbb33fb6","assets/assets/content/d42-8.json":"acc278eab079","assets/assets/content/d51-1.json":"017d248e1920","assets/assets/content/d51-2.json":"14b1febc099c","assets/assets/content/d51-3.json":"c13e5804fc76","assets/assets/content/d51-4.json":"9874509192b6","assets/assets/content/d52-5.json":"6a544913fa83","assets/assets/content/d52-6.json":"e91dca43e453","assets/assets/content/d52-7.json":"9f6716e8bbcc","assets/assets/content/d52-8.json":"cf55c984491a","assets/assets/content/d61-1.json":"1c0fa97f221e","assets/assets/content/d61-2.json":"a1b726171b99","assets/assets/content/d61-3.json":"698a1db3f319","assets/assets/content/d61-4.json":"fc6303850ba0","assets/assets/content/d62-5.json":"a2dd2de26a3b","assets/assets/content/d62-6.json":"5adf448455ba","assets/assets/content/d62-7.json":"984ad38b54f0","assets/assets/content/d62-8.json":"25b37a7fbb3f","assets/assets/content/e31-1.json":"c1f729022c8e","assets/assets/content/e31-2.json":"94878b21c89b","assets/assets/content/e31-3.json":"0668c357df72","assets/assets/content/e31-4.json":"129025862f23","assets/assets/content/e31-5.json":"d0ff7a7c591d","assets/assets/content/e31-6.json":"085ca0796472","assets/assets/content/e32-10.json":"0c2d44a5451e","assets/assets/content/e32-11.json":"ea816d6a544d","assets/assets/content/e32-12.json":"c0fc3b621f92","assets/assets/content/e32-7.json":"0e50b23bbca3","assets/assets/content/e32-8.json":"adaec3b6c40c","assets/assets/content/e32-9.json":"17c8e9c361a4","assets/assets/content/e41-1.json":"f437f084db81","assets/assets/content/e41-2.json":"c3fe7ee3d53f","assets/assets/content/e41-3.json":"c39e02c0404d","assets/assets/content/e41-4.json":"663a4bd49871","assets/assets/content/e41-5.json":"158e6a547566","assets/assets/content/e41-6.json":"4c08da88b4d1","assets/assets/content/e42-10.json":"a3c51a5cc684","assets/assets/content/e42-11.json":"a39adbc71206","assets/assets/content/e42-12.json":"b560b9c098e5","assets/assets/content/e42-7.json":"4c77a08a1d04","assets/assets/content/e42-8.json":"3e65e3747d20","assets/assets/content/e42-9.json":"34a7a777dfdb","assets/assets/content/e51-1.json":"e937aae90f95","assets/assets/content/e51-2.json":"dcac1f81b135","assets/assets/content/e51-3.json":"22a341a4160e","assets/assets/content/e51-4.json":"06923940c85f","assets/assets/content/e51-5.json":"98a168738b3c","assets/assets/content/e51-6.json":"82338e6483a2","assets/assets/content/e52-10.json":"14c249f67cf6","assets/assets/content/e52-11.json":"de7c197daaea","assets/assets/content/e52-12.json":"45293aabe4a0","assets/assets/content/e52-7.json":"632e7772c999","assets/assets/content/e52-8.json":"604042024d44","assets/assets/content/e52-9.json":"c9cba5993715","assets/assets/content/e61-1.json":"3593578af5e9","assets/assets/content/e61-2.json":"068bf03e2077","assets/assets/content/e61-3.json":"59f56b8ed1b4","assets/assets/content/e61-4.json":"3f3ae7e59644","assets/assets/content/e61-5.json":"5c0957f6fd1f","assets/assets/content/e61-6.json":"c7c070c89cbe","assets/assets/content/e62-10.json":"ac251019ae5f","assets/assets/content/e62-11.json":"24eb740c0e5f","assets/assets/content/e62-12.json":"d5cabb1176da","assets/assets/content/e62-7.json":"545d13321703","assets/assets/content/e62-8.json":"247780ca92a3","assets/assets/content/e62-9.json":"0c59195e767a","assets/assets/content/i11-1.json":"81f1f686d743","assets/assets/content/i11-2.json":"df34d4e57a99","assets/assets/content/i11-3.json":"eaa6b3caa9b7","assets/assets/content/i11-4.json":"98a2d1f63718","assets/assets/content/i12-1.json":"e7d202893768","assets/assets/content/i12-2.json":"90ae6765d5ff","assets/assets/content/i12-3.json":"9cdfa1593057","assets/assets/content/i12-4.json":"f6f416e8f130","assets/assets/content/i21-1.json":"9e348ff868ab","assets/assets/content/i21-2.json":"8614ea93b938","assets/assets/content/i21-3.json":"a7e2aeac4bde","assets/assets/content/i21-4.json":"ba3170bb6f97","assets/assets/content/i22-1.json":"796efd962ba2","assets/assets/content/i22-2.json":"5b70ff7485b5","assets/assets/content/i22-3.json":"1d308cc2fef0","assets/assets/content/i22-4.json":"7095480abddf","assets/assets/content/j01-1.json":"91e6fde41687","assets/assets/content/j01-2.json":"ece900577dc9","assets/assets/content/j01-3.json":"a36e6d5bb6dc","assets/assets/content/j01-4.json":"73a773bd7046","assets/assets/content/j02-1.json":"240253945667","assets/assets/content/j02-2.json":"faf40c5fd7b1","assets/assets/content/j02-3.json":"4289dff3249d","assets/assets/content/j02-4.json":"5a3f370265b4","assets/assets/content/j03-1.json":"8dace9075d49","assets/assets/content/j03-2.json":"d04c6a81908d","assets/assets/content/j03-3.json":"9ec41d35c1cb","assets/assets/content/j03-4.json":"01954dc0cf28","assets/assets/content/j04-1.json":"804135e59882","assets/assets/content/j04-2.json":"829dbef73ef3","assets/assets/content/j04-3.json":"cc9f1071218d","assets/assets/content/j04-4.json":"9d5a21d12f42","assets/assets/content/j05-1.json":"d35b2e5ec832","assets/assets/content/j05-2.json":"8f0afc23c298","assets/assets/content/j05-3.json":"569ef1c45d13","assets/assets/content/j05-4.json":"fce0391e63b9","assets/assets/content/j06-1.json":"b663832de8ad","assets/assets/content/j06-2.json":"f94cae6248d7","assets/assets/content/j06-3.json":"85c57f0b4956","assets/assets/content/j06-4.json":"6d97922d92c0","assets/assets/content/k11-1.json":"d57a6d07595b","assets/assets/content/k11-2.json":"af82440ecbd8","assets/assets/content/k11-3.json":"45d89eded88e","assets/assets/content/k11-4.json":"add99404a495","assets/assets/content/k11-5.json":"0babd7909546","assets/assets/content/k11-6.json":"2ec208253ec0","assets/assets/content/k11-7.json":"5b0f9299870d","assets/assets/content/k11-8.json":"124adccb8298","assets/assets/content/k12-1.json":"0e81ba9d5b37","assets/assets/content/k12-2.json":"16c4c5c96de5","assets/assets/content/k12-3.json":"ba35334e6f8b","assets/assets/content/k12-4.json":"f24ad163cb5f","assets/assets/content/k12-5.json":"bec36c0608ea","assets/assets/content/k12-6.json":"b01289604cd6","assets/assets/content/k12-7.json":"83b45196ad05","assets/assets/content/k12-8.json":"dbcec8edd9a8","assets/assets/content/k21-1.json":"df35254e6666","assets/assets/content/k21-2.json":"19c372a7317d","assets/assets/content/k21-3.json":"b50f86fc2f87","assets/assets/content/k21-4.json":"6c7f590b3aaa","assets/assets/content/k21-5.json":"f6ffb3e639aa","assets/assets/content/k21-6.json":"36301bb89e5e","assets/assets/content/k21-7.json":"e278f613a8e8","assets/assets/content/k21-8.json":"4ec08c64f212","assets/assets/content/k22-1.json":"1449f8cd9906","assets/assets/content/k22-2.json":"00e096d2dd27","assets/assets/content/k22-3.json":"c1dde9d1cb13","assets/assets/content/k22-4.json":"33fd47266390","assets/assets/content/k22-5.json":"199512b62179","assets/assets/content/k22-6.json":"a72d7628ef7a","assets/assets/content/k22-7.json":"b16dfa20d18a","assets/assets/content/k22-8.json":"b8ad403e85a9","assets/assets/content/k31-1.json":"a9a5f729bd84","assets/assets/content/k31-2.json":"73f716f6f54e","assets/assets/content/k31-3.json":"1adea5858533","assets/assets/content/k31-4.json":"69119a544937","assets/assets/content/k31-5.json":"6941bb31d979","assets/assets/content/k31-6.json":"a6e9762c6076","assets/assets/content/k31-7.json":"f6371ed04460","assets/assets/content/k31-8.json":"9c74d2d49374","assets/assets/content/k32-1.json":"405ec3c00e7c","assets/assets/content/k32-2.json":"5cf3a230680f","assets/assets/content/k32-3.json":"86bdec7ff0d5","assets/assets/content/k32-4.json":"0a54c5351aef","assets/assets/content/k32-5.json":"3d24cfd735c9","assets/assets/content/k32-6.json":"5fed64a4687e","assets/assets/content/k32-7.json":"d90d25e391c2","assets/assets/content/k32-8.json":"5f0473b96344","assets/assets/content/k41-1.json":"65d0bb156595","assets/assets/content/k41-2.json":"dbb5b1e979af","assets/assets/content/k41-3.json":"fe6831ff465f","assets/assets/content/k41-4.json":"ba58cef547f2","assets/assets/content/k41-5.json":"a50a98e2a1e9","assets/assets/content/k41-6.json":"dd62d53c6d60","assets/assets/content/k41-7.json":"e8951842da1f","assets/assets/content/k41-8.json":"7a172c275d81","assets/assets/content/k42-1.json":"70ffc1415256","assets/assets/content/k42-2.json":"b1c1313c982a","assets/assets/content/k42-3.json":"6fcb9004fe72","assets/assets/content/k42-4.json":"f72859341a60","assets/assets/content/k42-5.json":"db251e6c389e","assets/assets/content/k42-6.json":"18fe59b6bf53","assets/assets/content/k42-7.json":"a465a89bbe13","assets/assets/content/k42-8.json":"615365203b00","assets/assets/content/k51-1.json":"d7044041ce5a","assets/assets/content/k51-2.json":"af01af45e1a0","assets/assets/content/k51-3.json":"5115142d9c0f","assets/assets/content/k51-4.json":"a9a3b347a177","assets/assets/content/k51-5.json":"a9a7fcf3ec3d","assets/assets/content/k51-6.json":"9e85e88e5f73","assets/assets/content/k51-7.json":"7527288c658e","assets/assets/content/k51-8.json":"6797344b6c9a","assets/assets/content/k52-1.json":"f71a8efe5b19","assets/assets/content/k52-2.json":"63438b3cd42f","assets/assets/content/k52-3.json":"855119c99004","assets/assets/content/k52-4.json":"a0eaa3f7cfb2","assets/assets/content/k52-5.json":"173757109fd0","assets/assets/content/k52-6.json":"715b97d897b4","assets/assets/content/k52-7.json":"6c1a725d8a73","assets/assets/content/k52-8.json":"3172f9aff0db","assets/assets/content/k61-1.json":"7aebcb540cda","assets/assets/content/k61-2.json":"222747c6bc97","assets/assets/content/k61-3.json":"4936a0751c60","assets/assets/content/k61-4.json":"135288ad5165","assets/assets/content/k61-5.json":"e51841d1cc47","assets/assets/content/k61-6.json":"0dcda98cfb91","assets/assets/content/k61-7.json":"ac32cd9704a8","assets/assets/content/k61-8.json":"985a0429410d","assets/assets/content/k62-1.json":"6e6f72a2d219","assets/assets/content/k62-2.json":"bbcbb3d253a1","assets/assets/content/k62-3.json":"2c365194fe68","assets/assets/content/k62-4.json":"2f58907b2307","assets/assets/content/k62-5.json":"37db27844e89","assets/assets/content/k62-6.json":"305036e75680","assets/assets/content/k62-7.json":"21a8dbd9b2ce","assets/assets/content/k62-8.json":"e3b877d37a69","assets/assets/content/m11-1.json":"5d5a4f32190d","assets/assets/content/m11-2.json":"481d411d4632","assets/assets/content/m11-3.json":"c8e1eb9f0e17","assets/assets/content/m11-4.json":"e41f0149d3ef","assets/assets/content/m11-5.json":"0b4b259784e5","assets/assets/content/m12-1.json":"545cc1c298da","assets/assets/content/m12-2.json":"7d88e000dd44","assets/assets/content/m12-3.json":"7e642f95e2b1","assets/assets/content/m12-4.json":"c4c66fd5c267","assets/assets/content/m12-5.json":"1ddc707d0ba3","assets/assets/content/m12-6.json":"2b46a8ccd939","assets/assets/content/m21-1.json":"a0a4639120af","assets/assets/content/m21-2.json":"6790d8684b89","assets/assets/content/m21-3.json":"d9f376b515f5","assets/assets/content/m21-4.json":"96565738ca20","assets/assets/content/m21-5.json":"4d1dde616003","assets/assets/content/m21-6.json":"01067154c19f","assets/assets/content/m22-1.json":"8e0133b55c42","assets/assets/content/m22-2.json":"00774e1b8198","assets/assets/content/m22-3.json":"90a28abf56af","assets/assets/content/m22-4.json":"17a471a17e5c","assets/assets/content/m22-5.json":"fc7dd24d8326","assets/assets/content/m22-6.json":"2c0ef1b727aa","assets/assets/content/m31-1.json":"46a8397e4ce0","assets/assets/content/m31-2.json":"00d748915849","assets/assets/content/m31-3.json":"6d85acb3f111","assets/assets/content/m31-4.json":"67b164e97138","assets/assets/content/m31-5.json":"f8570e93f02c","assets/assets/content/m31-6.json":"e6af589edb68","assets/assets/content/m32-1.json":"8e4bf3d02596","assets/assets/content/m32-2.json":"c9123bcfa27f","assets/assets/content/m32-3.json":"a0bd449f4d9c","assets/assets/content/m32-4.json":"861b83795195","assets/assets/content/m32-5.json":"caaeedbdb06c","assets/assets/content/m32-6.json":"28f5450bd50d","assets/assets/content/m41-1.json":"07e86ba934a9","assets/assets/content/m41-2.json":"1cbe64ee39bf","assets/assets/content/m41-3.json":"44e427badccf","assets/assets/content/m41-4.json":"df259951708e","assets/assets/content/m41-5.json":"fa34bd7710f1","assets/assets/content/m41-6.json":"c413c55fdfa0","assets/assets/content/m42-1.json":"593d0700e147","assets/assets/content/m42-2.json":"f86bf977c826","assets/assets/content/m42-3.json":"68fe3034fc21","assets/assets/content/m42-4.json":"373f662b1b95","assets/assets/content/m42-5.json":"a7c4039d8755","assets/assets/content/m42-6.json":"54daec7e9269","assets/assets/content/m51-1.json":"1f2b1b1047f6","assets/assets/content/m51-2.json":"e03e42c71ce6","assets/assets/content/m51-3.json":"8e5bdf8031f5","assets/assets/content/m51-4.json":"dece327d5631","assets/assets/content/m51-5.json":"935a70d93a43","assets/assets/content/m51-6.json":"608025b93338","assets/assets/content/m52-1.json":"af80a980df7f","assets/assets/content/m52-2.json":"a318ab114d71","assets/assets/content/m52-3.json":"12e65492fe5c","assets/assets/content/m52-4.json":"804346d53d64","assets/assets/content/m52-5.json":"b2b2f8bedfcd","assets/assets/content/m52-6.json":"0d5ad46e5640","assets/assets/content/m61-1.json":"958a8a1ca1f0","assets/assets/content/m61-2.json":"684087a9d72c","assets/assets/content/m61-3.json":"2ed6c7fcfe07","assets/assets/content/m61-4.json":"06874f376159","assets/assets/content/m61-5.json":"4672315a2fd3","assets/assets/content/m61-6.json":"0053617bfaea","assets/assets/content/m62-1.json":"c4d78f799eb3","assets/assets/content/m62-2.json":"3359a7a27357","assets/assets/content/m62-3.json":"a9185181cb50","assets/assets/content/m62-4.json":"de2738c40324","assets/assets/content/m62-5.json":"4e4a7f142560","assets/assets/content/m62-6.json":"43286c9409fb","assets/assets/content/s31-1.json":"57041c87d3ba","assets/assets/content/s31-2.json":"d03ad0946896","assets/assets/content/s32-1.json":"2dd3ec8b6238","assets/assets/content/s32-2.json":"a48732aaf588","assets/assets/content/s41-1.json":"487d58ef0095","assets/assets/content/s41-2.json":"8d6607527746","assets/assets/content/s41-3.json":"af3fe7e68a61","assets/assets/content/s42-1.json":"d34402209ffa","assets/assets/content/s42-2.json":"cf9afc1af172","assets/assets/content/s42-3.json":"47b85a4d1437","assets/assets/content/s51-1.json":"91a0a9f3c4c9","assets/assets/content/s51-2.json":"0d83dc6c2b3a","assets/assets/content/s51-3.json":"bba80c8f7366","assets/assets/content/s52-1.json":"441f20879d16","assets/assets/content/s52-2.json":"92fb5245220f","assets/assets/content/s52-3.json":"6ca0019f7d44","assets/assets/content/s61-1.json":"aebbff442b90","assets/assets/content/s61-2.json":"15b477441cfe","assets/assets/content/s61-3.json":"8ae9b662f595","assets/assets/content/s62-1.json":"231f76088f2f","assets/assets/content/s62-2.json":"eedf4df38f70","assets/assets/content/s62-3.json":"27976083f5d3","assets/assets/content/z01-1.json":"66e38fa2a190","assets/assets/content/z01-2.json":"fcbdb0775e54","assets/assets/content/z01-3.json":"232574cb956d","assets/assets/content/z01-4.json":"3ec2ec696f32","assets/assets/content/z02-1.json":"ef77a9d5f40e","assets/assets/content/z02-2.json":"dd86906e79d9","assets/assets/content/z02-3.json":"db6f6c60b87c","assets/assets/content/z02-4.json":"6ac3fb876d2c","assets/assets/content/z03-1.json":"93d1bc0a0786","assets/assets/content/z03-2.json":"0d7ce0208d5d","assets/assets/content/z03-3.json":"f57e845f6357","assets/assets/content/z03-4.json":"75982ce88637","assets/assets/content/z04-1.json":"05462e77124c","assets/assets/content/z04-2.json":"a8196d6d8962","assets/assets/content/z04-3.json":"5343553a5320","assets/assets/content/z04-4.json":"3576cc2600b0","assets/assets/content/z05-1.json":"34052a7cd692","assets/assets/content/z05-2.json":"27f1c50f2082","assets/assets/content/z05-3.json":"14f2876eed5e","assets/assets/content/z05-4.json":"39e91ca8b166","assets/assets/content/z06-1.json":"a794acf821d0","assets/assets/content/z06-2.json":"96939f505f19","assets/assets/content/z06-3.json":"dea96c8bff16","assets/assets/content/z06-4.json":"e162e9862c6b","assets/assets/fonts/Dongle-Bold.ttf":"b88b3119d34c","assets/assets/fonts/NotoSansJP-Kana-400.ttf":"c1eb087582ca","assets/assets/fonts/NotoSansJP-Kana-700.ttf":"1995e77ee3fa","assets/assets/fonts/NotoSansKRExtra-400.ttf":"c7f83eafeb8c","assets/assets/fonts/NotoSansKRExtra-700.ttf":"834522a2ab2e","assets/assets/fonts/NotoSansSC-Zh-400.ttf":"0e90e0429ed8","assets/assets/fonts/NotoSansSC-Zh-700.ttf":"9ffaa3bc60b0","assets/assets/fonts/SUIT-Bold.ttf":"6a9bd0480312","assets/assets/fonts/SUIT-ExtraBold.ttf":"8679b1d4c55a","assets/assets/fonts/SUIT-Medium.ttf":"f9b7441d5cf4","assets/assets/fonts/SUIT-Regular.ttf":"e3821e39c2bc","assets/assets/friends/e1.png":"02cc56f1492d","assets/assets/friends/f1.png":"4ae058352ebf","assets/assets/friends/f2.png":"a6b30ca95e74","assets/assets/friends/f3.png":"9c5626aaae67","assets/assets/friends/g1.png":"88b17a65b115","assets/assets/friends/g2.png":"e0843443fd33","assets/assets/friends/g3.png":"68d025ca21ea","assets/assets/friends/r1.png":"dc7b7cd6f787","assets/assets/friends/s1.png":"bce3f03cab8c","assets/assets/friends/w1.png":"a4e5c465881b","assets/assets/friends/w2.png":"7a39530caff9","assets/assets/friends/w3.png":"74758fb6463a","assets/assets/say/e.json":"83750c0dee85","assets/assets/say/ids.json":"5233495e1eea","assets/assets/say/j.json":"81981d92f47d","assets/assets/say/k.json":"045795a923ea","assets/assets/say/t.json":"7a0f7f58fba8","assets/assets/say/z.json":"c1fd59fca859","assets/fonts/MaterialIcons-Regular.otf":"f2ab72c56d14","assets/fonts/fallback/Roboto-Regular.ttf":"79e851404657","assets/shaders/ink_sparkle.frag":"2dca5ab93d4e","assets/shaders/stretch_effect.frag":"ab412f07a5b9","canvaskit/canvaskit.js":"4719b51c8e2a","canvaskit/canvaskit.wasm":"f3c2ff164f32","canvaskit/chromium/canvaskit.js":"b836e30a284b","canvaskit/chromium/canvaskit.wasm":"e269e717aad8","cheer.json":"60b025030d17","favicon-star.png":"416001dccf01","favicon.png":"416001dccf01","flutter.js":"d2e7708f08b4","flutter_bootstrap.js":"91876bdfee95","handwrite/digits.js":"8dd778bab425","handwrite/index.html":"2b1b1dd234ba","icons/Icon-192-star.png":"3cd39de41e5a","icons/Icon-192.png":"3cd39de41e5a","icons/Icon-512-star.png":"13c29bdd52e2","icons/Icon-512.png":"13c29bdd52e2","icons/Icon-maskable-192-star.png":"689f14da66f4","icons/Icon-maskable-192.png":"689f14da66f4","icons/Icon-maskable-512-star.png":"63d26c3a315b","icons/Icon-maskable-512.png":"63d26c3a315b","icons/apple-touch-icon-star.png":"208bc09a7566","icons/apple-touch-icon.png":"208bc09a7566","index.html":"63999ce62e64","main.dart.js":"a33440e2e3b8","main.dart.js_1.part.js":"6972a07d831b","main.dart.js_2.part.js":"cd993448b7c9","main.dart.js_3.part.js":"11db8f52818c","main.dart.js_4.part.js":"337d1eba12d9","main.dart.js_5.part.js":"244a38ebe003","main.dart.js_6.part.js":"47ef2c13cc2c","manifest.json":"e3f922d31dc5","mic.js":"b6700f150160","play/index.html":"9b839fb97455","play/monsters.js":"38077f8da4b4","push.js":"2d3c5fa1da6c","shader_memory.js":"d4e7060572fd","shaders.json":"d78ede9bd84b","speed/index.html":"dd65d472ec5a","speed_log.js":"1be39f8d2b54","version.json":"1be46642b47b","voice-test/index.html":"a3f72f44b9ab","voice-test/voice-now.js":"c43fabbd872d","voice.js":"c7937bb7bc30","write/index.html":"4d115f35061e"};
const STORE = 'ai-tutor-files-v2';
// 앱을 켜는 데 꼭 필요한 파일. 새 판을 쓸 수 있으려면 이것이 모두 저장돼 있어야 해요.
const CORE = ["index.html", "flutter_bootstrap.js", "voice.js", "mic.js", "shader_memory.js", "speed_log.js", "shaders.json", "manifest.json", "version.json", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "main.dart.js", "main.dart.js_1.part.js", "main.dart.js_2.part.js", "main.dart.js_3.part.js", "main.dart.js_4.part.js", "main.dart.js_5.part.js", "main.dart.js_6.part.js", "assets/assets/fonts/Dongle-Bold.ttf", "assets/assets/fonts/NotoSansJP-Kana-400.ttf", "assets/assets/fonts/NotoSansJP-Kana-700.ttf", "assets/assets/fonts/NotoSansKRExtra-400.ttf", "assets/assets/fonts/NotoSansKRExtra-700.ttf", "assets/assets/fonts/NotoSansSC-Zh-400.ttf", "assets/assets/fonts/NotoSansSC-Zh-700.ttf", "assets/assets/fonts/SUIT-Bold.ttf", "assets/assets/fonts/SUIT-ExtraBold.ttf", "assets/assets/fonts/SUIT-Medium.ttf", "assets/assets/fonts/SUIT-Regular.ttf", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf"];

// ── 잠금 ──
// 공개된 곳에는 잠근 파일(x/지문)만 있어요. 가족 기기는 로그인해서 받은 열쇠로 풀고, 푼 것을 이 기기에 저장해 둬요.
// 그래서 푸는 일은 처음 받을 때 한 번뿐이고, 평소에는 저장해 둔 것을 바로 써요.
// PLAIN: 잠그지 않는 파일 (켜는 화면, 홈 화면 아이콘). LOCKED가 false면(개발용) 예전처럼 그대로 받아요.
const PLAIN = new Set(["favicon-star.png", "favicon.png", "icons/Icon-192-star.png", "icons/Icon-192.png", "icons/Icon-512-star.png", "icons/Icon-512.png", "icons/Icon-maskable-192-star.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512-star.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon-star.png", "icons/apple-touch-icon.png", "index.html", "manifest.json"]);
const LOCKED = 'yes' === 'yes';
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', json: 'application/json', wasm: 'application/wasm', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', svg: 'image/svg+xml', ttf: 'font/ttf', otf: 'font/otf', css: 'text/css', txt: 'text/plain; charset=utf-8', frag: 'application/octet-stream', bin: 'application/octet-stream' };
const typeOf = (path) => TYPES[path.slice(path.lastIndexOf('.') + 1).toLowerCase()] || 'application/octet-stream';
let keyReady = null;
function savedKey() {
  return new Promise((ok) => {
    try {
      const q = indexedDB.open('ai-tutor-lock', 1);
      q.onupgradeneeded = () => q.result.createObjectStore('k');
      q.onerror = q.onblocked = () => ok(null);
      q.onsuccess = () => {
        try {
          const g = q.result.transaction('k').objectStore('k').get('key');
          g.onsuccess = () => { q.result.close(); ok(g.result || null); };
          g.onerror = () => { q.result.close(); ok(null); };
        } catch (_) { ok(null); }
      };
    } catch (_) { ok(null); }
  });
}
async function lockKey() {
  if (!keyReady) keyReady = savedKey().then((raw) => (raw ? crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']) : null)).catch(() => null);
  const k = await keyReady;
  if (!k) keyReady = null;
  return k;
}
// 잠긴 파일을 받아 풀어요. 열쇠가 없거나 맞지 않으면 null.
async function unlock(path) {
  const k = await lockKey();
  if (!k) return null;
  const res = await fetch(scopePath + 'x/' + FILES[path], { cache: 'no-cache' }).catch(() => null);
  if (!res || !res.ok) return null;
  try {
    const buf = await res.arrayBuffer();
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, k, buf.slice(12));
    return new Response(plain, { status: 200, headers: { 'content-type': typeOf(path) } });
  } catch (_) {
    return null;
  }
}
const locked = (path) => LOCKED && !PLAIN.has(path);
const coreKept = async (store) => (await Promise.all(CORE.map((p) => store.match(keyOf(p))))).every(Boolean);

const scopePath = new URL(self.registration.scope).pathname;
const keyOf = (path) => scopePath + path + '?h=' + FILES[path];
const pathOf = (key) => new URL(key, self.location.origin).pathname.slice(scopePath.length);

async function hashOf(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  return Array.from(d.subarray(0, 6), (b) => b.toString(16).padStart(2, '0')).join('');
}

// 받은 내용이 이 판의 것이 맞을 때만 저장해요 (올린 직후에는 옛 파일이 잠깐 섞여 올 수 있어요).
async function keep(store, path, res) {
  const buf = await res.clone().arrayBuffer();
  if ((await hashOf(buf)) !== FILES[path]) return false;
  const h = new Headers();
  const type = res.headers.get('content-type');
  if (type) h.set('content-type', type);
  await store.put(keyOf(path), new Response(buf, { status: 200, headers: h }));
  return true;
}

async function take(store, path) {
  if (!FILES[path] || (await store.match(keyOf(path)))) return true;
  if (locked(path)) {
    const res = await unlock(path);
    return !!res && (await keep(store, path, res));
  }
  const get = async (url, cache) => {
    const res = await fetch(url, { cache }).catch(() => null);
    return !!res && res.ok && (await keep(store, path, res));
  };
  // 옛 파일이 잠깐 섞여 오면 저장된 것을 거치지 않게 주소를 달리해서 한 번 더 받아요.
  return (await get(scopePath + path, 'no-cache')) || (await get(scopePath + path + '?u=' + VERSION, 'reload'));
}

// 새 판이 맡기 전에 열려 있던 화면들. 이 화면이 앱 본체의 나머지 조각을 찾으면 옛 판의 것을 줘야 해요.
const OLD = scopePath + '__old-pages';
const oldPages = async (store) => ((await store.match(OLD)) ? (await store.match(OLD)).json() : []);
const openPages = async () => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map((c) => c.id);
const tell = async (m) => { for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage(m); };

// 옛 판의 파일 치우기. 옛 화면이 아직 열려 있으면 다음으로 미뤄요. (공부 기록과 로그인은 여기에 없어요.)
async function tidy() {
  const store = await caches.open(STORE);
  const open = await openPages();
  if (LOCKED && !(await coreKept(store))) return; // 새 판을 다 풀어 두기 전에는 예전 파일을 지우지 않아요.
  if ((await oldPages(store)).some((id) => open.includes(id))) return;
  for (const k of await caches.keys()) if (k.startsWith('ai-tutor-') && k !== STORE) await caches.delete(k);
  for (const req of await store.keys()) {
    const u = new URL(req.url);
    if (u.pathname + u.search !== keyOf(pathOf(req.url))) await store.delete(req);
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const store = await caches.open(STORE);
    // 예전 판(v1)이 저장해 둔 그림 엔진과 글꼴은 내용이 같으면 그대로 옮겨 써요.
    if (await caches.has('ai-tutor-static-v1')) {
      const old = await caches.open('ai-tutor-static-v1');
      for (const req of await old.keys()) {
        const p = pathOf(req.url);
        if (FILES[p] && !(await store.match(keyOf(p)))) {
          const r = await old.match(req);
          if (r) await keep(store, p, r).catch(() => {});
        }
      }
    }
    // 아직 열쇠가 없는 기기(처음 여는 기기, 잠그기 전 판을 쓰던 기기)는 먼저 맡고, 켜는 화면이 열쇠를 받은 다음에 채워요.
    // 그동안 열려 있던 화면(공부하는 중일 수 있어요)에는 기기에 있던 예전 파일을 줘요.
    if (LOCKED && !(await lockKey())) return self.skipWaiting();
    let done = 0;
    const ok = await Promise.all(CORE.map(async (p) => {
      const got = await take(store, p);
      done++;
      await tell({ type: 'progress', done, total: CORE.length }).catch(() => {});
      return got;
    }));
    if (ok.includes(false)) throw new Error('새 판을 아직 다 못 받았어요');
    // 맡기 바로 전에 적어 둬요. 맡은 뒤에 새로 열리는 화면은 여기에 들어가지 않아요.
    await store.put(OLD, new Response(JSON.stringify(await openPages())));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    await self.clients.claim();
    await tidy();
  })());
});

self.addEventListener('message', (e) => {
  const m = e.data || {};
  if (m.type === 'go') self.skipWaiting();
  if (m.type === 'version' && e.ports && e.ports[0]) e.ports[0].postMessage(VERSION);
  if (m.type === 'claim') e.waitUntil(self.clients.claim());
  if (m.type === 'key') keyReady = null; // 켜는 화면이 열쇠를 새로 넣었어요.
  // 켤 수 있는지: 꼭 필요한 파일이 다 있는지, 열쇠가 있는지
  if (m.type === 'ready' && e.ports && e.ports[0]) e.waitUntil((async () => {
    const store = await caches.open(STORE);
    e.ports[0].postMessage({ v: VERSION, core: !LOCKED || (await coreKept(store)), key: !LOCKED || !!(await lockKey()) });
  })());
  // 꼭 필요한 파일을 받아 풀어 둬요. 다 되면 true.
  if (m.type === 'fill' && e.ports && e.ports[0]) e.waitUntil((async () => {
    const store = await caches.open(STORE);
    let done = 0;
    const ok = await Promise.all(CORE.map(async (p) => {
      const got = await take(store, p).catch(() => false);
      done++;
      e.ports[0].postMessage({ done, total: CORE.length });
      return got;
    }));
    e.ports[0].postMessage({ ok: !ok.includes(false) });
  })());
  // 처음 켰을 때 이미 받은 파일(그림 엔진, 글꼴)을 저장해 둬요. 다음에는 인터넷 없이도 바로 켜져요.
  if (m.type === 'keep') e.waitUntil((async () => {
    const store = await caches.open(STORE);
    for (const p of m.paths) if (FILES[p]) await take(store, p).catch(() => {});
    await tidy();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(scopePath)) return; // 서버(Supabase) 요청은 건드리지 않아요
  let path = decodeURIComponent(url.pathname.slice(scopePath.length));
  if (path === '' || path.endsWith('/')) path += 'index.html';
  if (!FILES[path]) return;
  e.respondWith((async () => {
    const store = await caches.open(STORE);
    if (path.startsWith('main.dart.js') && (await oldPages(store)).includes(e.clientId)) {
      const olds = (await store.keys()).filter((r) => pathOf(r.url) === path && new URL(r.url).search !== '?h=' + FILES[path]);
      const stale = olds.length ? await store.match(olds[olds.length - 1]) : await caches.match(url.origin + scopePath + path);
      if (stale) return stale;
    }
    const hit = await store.match(keyOf(path));
    if (hit) return hit;
    if (locked(path)) {
      const plain = await unlock(path);
      if (!plain) {
        // 아직 열쇠를 못 받았어요 (예전 판으로 공부하는 중). 기기에 있던 예전 파일을 줘요.
        const olds = (await store.keys()).filter((r) => pathOf(r.url) === path);
        const stale = olds.length ? await store.match(olds[olds.length - 1]) : null;
        return stale || new Response('', { status: 503, statusText: 'locked' });
      }
      e.waitUntil(keep(store, path, plain.clone()).catch(() => {}));
      return plain;
    }
    // 올린 직후에는 옛 파일이 잠깐 섞여 올 수 있어요. 지문이 맞는 것을 받아 저장하고 그것을 줘요.
    if (LOCKED && (await take(store, path).catch(() => false))) { const kept = await store.match(keyOf(path)); if (kept) return kept; }
    const res = await fetch(req);
    if (res.ok) e.waitUntil(keep(store, path, res.clone()).catch(() => {}));
    return res;
  })());
});

// ── 공부 알림 ──
// 알림이 오면 꼭 화면에 띄워야 해요. 안 띄우면 아이폰이 이 앱의 알림 허락을 거둬 가요. 그래서 글을 못 읽어도 기본 글을 띄워요.
self.addEventListener('push', (e) => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch (_) {}
  const at = new URL(n.navigate || './', self.registration.scope);
  e.waitUntil(self.registration.showNotification(n.title || '친구가 부르고 있어!', {
    body: n.body || '오늘의 길을 보러 와.',
    icon: 'icons/Icon-192-star.png',
    tag: n.tag,
    lang: 'ko',
    data: { url: at.href.startsWith(self.registration.scope) ? at.href : self.registration.scope },
  }));
});

// 알림을 누르면 열려 있는 앱으로 가고, 없으면 새로 열어요. 풀던 문제는 그대로예요.
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = all.find((c) => c.url.startsWith(self.registration.scope));
    if (open) { try { return await open.focus(); } catch (_) {} }
    return self.clients.openWindow((e.notification.data && e.notification.data.url) || self.registration.scope);
  })());
});
