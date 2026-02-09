<<<<<<< HEAD
// 接口地址（后续通过Nginx反向代理，不用写8080端口）
const PRODUCTION_API = "/api/factory/production";
const DEVICES_API = "/api/factory/devices";

// 初始化页面：加载数据+定时刷新
window.onload = function() {
    loadProductionData();
    loadDeviceData();
    // 每5秒刷新一次数据（模拟实时监控）
    setInterval(() => {
        loadProductionData();
        loadDeviceData();
    }, 5000);
};

// 加载生产指标数据
function loadProductionData() {
    fetch(PRODUCTION_API)
        .then(response => response.json())
        .then(data => {
            document.getElementById("totalDevices").innerText = data.totalDevices;
            document.getElementById("onlineDevices").innerText = data.onlineDevices;
            document.getElementById("progress").innerText = data.progress;
            document.getElementById("finishedProducts").innerText = data.finishedProducts;
            document.getElementById("targetProducts").innerText = data.targetProducts;
        })
        .catch(error => console.error("加载生产数据失败：", error));
}

// 加载设备列表数据
function loadDeviceData() {
    fetch(DEVICES_API)
        .then(response => response.json())
        .then(devices => {
            const tableBody = document.getElementById("deviceTableBody");
            tableBody.innerHTML = ""; // 清空原有数据

            devices.forEach(device => {
                const tr = document.createElement("tr");
                // 设备ID
                tr.innerHTML = `
                    <td>${device.deviceId}</td>
                    <td>${device.deviceName}</td>
                    <td class="status-${getStatusClass(device.status)}">${device.status}</td>
                    <td>${device.temperature}</td>
                    <td>${device.runTime}</td>
                `;
                tableBody.appendChild(tr);
            });
        })
        .catch(error => console.error("加载设备数据失败：", error));
}

// 映射状态到样式类
function getStatusClass(status) {
    switch (status) {
        case "运行": return "running";
        case "停机": return "stop";
        case "故障": return "error";
        default: return "";
    }
=======
// 接口地址（后续通过Nginx反向代理，不用写8080端口）
const PRODUCTION_API = "/api/factory/production";
const DEVICES_API = "/api/factory/devices";

// 初始化页面：加载数据+定时刷新
window.onload = function() {
    loadProductionData();
    loadDeviceData();
    // 每5秒刷新一次数据（模拟实时监控）
    setInterval(() => {
        loadProductionData();
        loadDeviceData();
    }, 5000);
};

// 加载生产指标数据
function loadProductionData() {
    fetch(PRODUCTION_API)
        .then(response => response.json())
        .then(data => {
            document.getElementById("totalDevices").innerText = data.totalDevices;
            document.getElementById("onlineDevices").innerText = data.onlineDevices;
            document.getElementById("progress").innerText = data.progress;
            document.getElementById("finishedProducts").innerText = data.finishedProducts;
            document.getElementById("targetProducts").innerText = data.targetProducts;
        })
        .catch(error => console.error("加载生产数据失败：", error));
}

// 加载设备列表数据
function loadDeviceData() {
    fetch(DEVICES_API)
        .then(response => response.json())
        .then(devices => {
            const tableBody = document.getElementById("deviceTableBody");
            tableBody.innerHTML = ""; // 清空原有数据

            devices.forEach(device => {
                const tr = document.createElement("tr");
                // 设备ID
                tr.innerHTML = `
                    <td>${device.deviceId}</td>
                    <td>${device.deviceName}</td>
                    <td class="status-${getStatusClass(device.status)}">${device.status}</td>
                    <td>${device.temperature}</td>
                    <td>${device.runTime}</td>
                `;
                tableBody.appendChild(tr);
            });
        })
        .catch(error => console.error("加载设备数据失败：", error));
}

// 映射状态到样式类
function getStatusClass(status) {
    switch (status) {
        case "运行": return "running";
        case "停机": return "stop";
        case "故障": return "error";
        default: return "";
    }
>>>>>>> 36db714afbfba4fb3604dee92a0f21964990a189
}