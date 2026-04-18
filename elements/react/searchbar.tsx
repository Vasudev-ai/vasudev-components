<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Search Bar Component</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Segoe UI', sans-serif;
    }

    body {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #0f172a;
    }

    .search-container {
      position: relative;
      width: 320px;
    }

    .search-input {
      width: 100%;
      padding: 12px 45px 12px 15px;
      border-radius: 999px;
      border: 2px solid transparent;
      outline: none;
      background: #1e293b;
      color: #fff;
      font-size: 14px;
      transition: 0.3s ease;
    }

    .search-input::placeholder {
      color: #94a3b8;
    }

    .search-input:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 10px rgba(59,130,246,0.5);
    }

    .search-btn {
      position: absolute;
      right: 5px;
      top: 50%;
      transform: translateY(-50%);
      background: #3b82f6;
      border: none;
      border-radius: 50%;
      width: 35px;
      height: 35px;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: 0.3s;
    }

    .search-btn:hover {
      background: #2563eb;
    }

    .search-btn svg {
      width: 16px;
      height: 16px;
      fill: white;
    }

  </style>
</head>

<body>

  <div class="search-container">
    <input type="text" class="search-input" placeholder="Search something...">
    
    <button class="search-btn">
      <svg viewBox="0 0 24 24">
        <path d="M10 2a8 8 0 105.293 14.293l4.707 4.707 1.414-1.414-4.707-4.707A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"/>
      </svg>
    </button>
  </div>

</body>
</html>