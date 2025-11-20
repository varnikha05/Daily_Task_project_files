
 
$(document).ready(function () {
  $.ajax({
    url: "https://jsonplaceholder.typicode.com/posts", 
    type: "GET",
    dataType: "json",
    //timeout: 1000, //sec--->
 
    success: function (response) {
      const posts = response.slice(1, 7); // Show  posts
      let tableRows = "";
 
      posts.forEach(post => {
        tableRows += `
          <tr>
            <td class="border border-gray-300 px-4 py-2">${post.id}</td>
            <td class="border border-gray-300 px-4 py-2">${post.title}</td>
            <td class="border border-gray-300 px-4 py-2">${post.body}</td>
          </tr>`;
      });
 
      $("#dataTable").html(tableRows);
    },
 
    error: function (xhr, status, error) {
      $("#dataTable").html(
        `<tr><td colspan="3" class="text-center p-4 text-red-500">Error: ${status}, ${error}</td></tr>`
      );
      console.error("Error:", status, error);
    }
  });
});
 