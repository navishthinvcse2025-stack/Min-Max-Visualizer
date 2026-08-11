from flask import Flask, render_template, request, jsonify

from algorithms import analyze_array, performance_analysis


app = Flask(__name__)


# ------------------------------------------------------------
# HOME PAGE
# ------------------------------------------------------------

@app.route("/")
def home():
    return render_template("index.html")


# ------------------------------------------------------------
# ANALYZE USER INPUT
# ------------------------------------------------------------

@app.route("/analyze", methods=["POST"])
def analyze():

    try:

        data = request.get_json()

        if data is None:
            return jsonify({
                "success": False,
                "error": "No input data received."
            }), 400


        array = data.get("array")


        if array is None:
            return jsonify({
                "success": False,
                "error": "Array is required."
            }), 400


        if not isinstance(array, list):
            return jsonify({
                "success": False,
                "error": "Array must be a list."
            }), 400


        if len(array) == 0:
            return jsonify({
                "success": False,
                "error": "Array cannot be empty."
            }), 400


        # Convert values to integers

        try:

            array = [
                int(value)
                for value in array
            ]

        except (ValueError, TypeError):

            return jsonify({
                "success": False,
                "error": "Array must contain integers only."
            }), 400


        # ----------------------------------------------------
        # RUN ACTUAL ALGORITHM
        # ----------------------------------------------------

        result = analyze_array(array)


        # ----------------------------------------------------
        # PERFORMANCE DATA
        # ----------------------------------------------------

        performance = performance_analysis()


        # Add performance information

        result["performance"] = performance


        # ----------------------------------------------------
        # RETURN RESULT TO JAVASCRIPT
        # ----------------------------------------------------

        return jsonify({
            "success": True,
            **result
        })


    except ValueError as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


    except Exception as error:

        print("Server Error:", error)

        return jsonify({
            "success": False,
            "error": "An unexpected error occurred."
        }), 500


# ------------------------------------------------------------
# RUN FLASK APPLICATION
# ------------------------------------------------------------

if __name__ == "__main__":

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )