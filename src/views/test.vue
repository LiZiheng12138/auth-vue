 <template>
    <div class="app-container">
        <div style="background-color: #ffffff;">
            <div id="container"></div>
        </div>
    </div>
</template>
 <!--
<script setup>
import AMapLoader from '@amap/amap-jsapi-loader';
/*在Vue3中使用时,需要引入Vue3中的shallowRef方法(使用shallowRef进行非深度监听,
因为在Vue3中所使用的Proxy拦截操作会改变JSAPI原生对象,所以此处需要区别Vue2使用方式对地图对象进行非深度监听,
否则会出现问题,建议JSAPI相关对象采用非响应式的普通对象来存储)*/
import { shallowRef } from '@vue/reactivity';
import { Toast } from 'vant';
import { ref } from "vue";
import { gcj02towgs84 } from "@/plugins/position.js";

// const map = shallowRef(null);
const path = ref([]);
const current_position = ref([]);

function initMap() {
    window._AMapSecurityConfig = {
        securityJsCode: '297ad22237fec10d1e0c936095842af1',
    }
    AMapLoader.load({
        key: "78c62f54fe8a82a0e2d8f07dffb14585", // 申请好的Web端开发者Key，首次调用 load 时必填
        version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: [''], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
    }).then((AMap) => {
        const map = new AMap.Map("container", {  //设置地图容器id
            viewMode: "3D",    //是否为3D地图模式
            zoom: 13,           //初始化地图级别
            center: [121.8125439, 29.870764], //初始化地图中心点位置
        });

    }).catch(e => {
        console.log(e);
    })

}
getCurrentPosition();

function getCurrentPosition() {
    window._AMapSecurityConfig = {
        securityJsCode: '297ad22237fec10d1e0c936095842af1',
    }
    AMapLoader.load({
        key: "78c62f54fe8a82a0e2d8f07dffb14585", // 申请好的Web端开发者Key，首次调用 load 时必填
        version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: [''], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
    }).then((AMap) => {
        const map = new AMap.Map("container", {  //设置地图容器id
            viewMode: "3D",    //是否为3D地图模式
            zoom: 13,           //初始化地图级别
            center: [113.808299, 34.791787], //初始化地图中心点位置
        });
        map.plugin('AMap.Geolocation', function () {
            var geolocation = new AMap.Geolocation({
                enableHighAccuracy: true,//是否使用高精度定位，默认:true
                timeout: 10000,          //超过10秒后停止定位，默认：无穷大
                maximumAge: 0,           //定位结果缓存0毫秒，默认：0
                convert: true,           //自动偏移坐标，偏移后的坐标为高德坐标，默认：true
                showButton: true,        //显示定位按钮，默认：true
                buttonPosition: 'LB',    //定位按钮停靠位置，默认：'LB'，左下角
                buttonOffset: new AMap.Pixel(10, 20),//定位按钮与设置的停靠位置的偏移量，默认：Pixel(10, 20)
                showMarker: true,        //定位成功后在定位到的位置显示点标记，默认：true
                showCircle: true,        //定位成功后用圆圈表示定位精度范围，默认：true
                panToLocation: true,     //定位成功后将定位到的位置作为地图中心点，默认：true
                zoomToAccuracy: true,    //定位成功后调整地图视野范围使定位位置及精度范围视野内可见，默认：false
                useNative: true,         //是否使用高德定位sdk用来辅助优化定位效果，默认：false
                // 精度圈的颜色
                circleStyle: {
                    strokeColor: '#0093FF',
                    fillColor: '#02B0FF',
                    strokeOpacity: 0.5,
                    strokeWeight: 1,
                    fillOpacity: 0.2
                },
                // 定位点的样式
                markerOptions: {
                    icon: new AMap.Icon({
                        size: new AMap.Size(20, 20),  //图标大小
                        image: "https://webapi.amap.com/theme/v1.3/markers/n/mark_b1.png",
                        imageSize: new AMap.Size(20, 20)
                    })
                },
                
                extensions: 'all'
            });
            map.addControl(geolocation);
            geolocation.getCurrentPosition(function (status, result) {
                if (status == 'complete') {
                    onComplete(result)
                } else {
                    onError(result)
                }
            });
        });
        function onComplete(data) {
            // data是具体的定位信息
            console.log("定位信息", data);

        }

        function onError(data) {
            // 定位出错
            Toast.fail('定位失败，请刷新重试');

        }
    }).catch(e => {
        console.log(e);
    })
}

// initMap()
</script>
 
<style>
#container {
    padding: 0px;
    margin: 0px;
    width: 100%;
    height: 800px;
}
</style> -->